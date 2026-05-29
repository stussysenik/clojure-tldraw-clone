(ns tldraw.core
  "Main entry point — boots the tldraw.clj application.
   Architecture: uni-directional data flow.
     DOM events → event normalizer → XState interpreter → store mutations
     → atom swap → UI re-render via UIx use-atom."

  (:require [uix.core :as uix :refer [$ defui]]
            [uix.dom :as uix.dom]
            [uix.hooks.alpha :as hooks]
            [tldraw.state :as state :refer [undo! redo!]]
            [tldraw.store :as store]
            [tldraw.tools :refer [tool-registry]]
            [tldraw.machine :as machine]
            [tldraw.events :as evt]
            [tldraw.geometry :as geo]
            [tldraw.ui.canvas :refer [infinite-canvas]]
            [tldraw.ui.toolbar :refer [toolbar]]))

;; Global atoms — stable references
(defonce app-hist (state/create-history
                    {:shapes     {}
                     :camera     {:x 0 :y 0 :z 1.0}
                     :tool       {:machine :select :state :idle :path [:idle]}
                     :selected   #{}
                     :page/order []}))
(defonce tool-ctx (atom {:origin nil :drag-origin nil :start-origin nil
                          :brush nil :brush-origin nil
                          :hit {:shape nil :bounds nil}}))

;; ═══════════════════════════════════════════════════════════════
;; Action map — side effects
;; ═══════════════════════════════════════════════════════════════

(defn- action-map [hist]
  {:select-shape
   (fn [ctx e]
     (if-let [id (get-in e [:hit :shape :id])]
       (if (contains? (:modifiers e) :shift)
         (store/toggle-selection! hist id)
         (store/select-shapes! hist [id])))
     ctx)

   :deselect-all
   (fn [ctx _] (store/deselect-all! hist) ctx)

   :translate-shapes
   (fn [ctx e]
     (let [dx (- (:x (:point e)) (:x (:drag-origin ctx)))
           dy (- (:y (:point e)) (:y (:drag-origin ctx)))]
       (doseq [shape (store/selected-shapes hist)]
         (store/update-shape! hist (:id shape)
                              (fn [s] (-> s (update :x + dx) (update :y + dy)))))
       (assoc ctx :drag-origin (:point e))))

   :commit-translate
   (fn [ctx _] (assoc ctx :drag-origin nil :start-origin nil))

   :update-brush
   (fn [ctx e]
     (assoc ctx :brush {:origin (:brush-origin ctx) :current (:point e)}))

   :commit-brush
   (fn [ctx e]
     (let [bo (:brush-origin ctx) p (:point e)
           min-x (min (:x bo) (:x p)) min-y (min (:y bo) (:y p))
           w (Math/abs (- (:x p) (:x bo))) h (Math/abs (- (:y p) (:y bo)))]
       (when (and (> w 2) (> h 2))
         (let [st (state/present hist)
               in-rect (geo/shapes-in-rect (:shapes st) (:page/order st)
                                           {:x min-x :y min-y :w w :h h})]
           (if (contains? (:modifiers e) :shift)
             (doseq [s in-rect] (store/toggle-selection! hist (:id s)))
             (store/select-shapes! hist (map :id in-rect)))))
       (assoc ctx :brush nil :brush-origin nil)))

   :set-rect-origin
   (fn [ctx e] (assoc ctx :origin (:point e)))

   :preview-rect
   (fn [ctx e] (assoc ctx :brush {:origin (:origin ctx) :current (:point e)}))

   :create-rect
   (fn [ctx e]
     (let [ox (:x (:origin ctx)) oy (:y (:origin ctx))
           ex (:x (:point e)) ey (:y (:point e))
           min-x (min ox ex) min-y (min oy ey)
           w (Math/abs (- ex ox)) h (Math/abs (- ey oy))]
       (when (> (max w h) 3)
         (store/create-shape! hist {:type :rectangle :x min-x :y min-y
                                    :props {:geo :rectangle :w (max w 3) :h (max h 3)
                                            :color :black}}))
       (store/set-tool! hist {:machine :select :state :idle :path [:idle]})
       (assoc ctx :brush nil :origin nil)))

   :set-pan-origin
   (fn [ctx e] (assoc ctx :origin (:screen-point e)))

   :pan-camera
   (fn [ctx e]
     (let [dx (- (:x (:screen-point e)) (:x (:origin ctx)))
           dy (- (:y (:screen-point e)) (:y (:origin ctx)))]
       (store/set-camera! hist (fn [cam] (evt/camera-pan cam dx dy)))
       (assoc ctx :origin (:screen-point e))))})

;; ═══════════════════════════════════════════════════════════════
;; Event dispatch — reads current state from atom, no stale closures
;; ═══════════════════════════════════════════════════════════════

(defn dispatch-event [event-type e]
  (let [app (state/present app-hist)
        tool-state (:tool app)
        machine-def (get tool-registry (:machine tool-state))
        ctx @tool-ctx
        state-event (evt/pointer-event event-type e
                                       (:camera app)
                                       (:shapes app)
                                       (:page/order app))
        new-tool-state (machine/send machine-def tool-state
                                     state-event (action-map app-hist))]
    (store/set-tool! app-hist (dissoc new-tool-state :context))
    (reset! tool-ctx (:context new-tool-state))))

(defn dispatch-zoom [e]
  (let [delta (.-deltaY e)
        scale (if (< delta 0) 1.1 0.9)
        sx (.-clientX e) sy (.-clientY e)]
    (store/set-camera! app-hist
                       (fn [cam] (evt/camera-zoom cam sx sy scale)))))

;; ═══════════════════════════════════════════════════════════════
;; Stable handler references (no stale closures)
;; ═══════════════════════════════════════════════════════════════

(defn handle-pointer-down [e] (dispatch-event :pointer-down e))
(defn handle-pointer-move [e] (dispatch-event :pointer-move e))
(defn handle-pointer-up [e] (dispatch-event :pointer-up e))
(defn handle-wheel [e] (dispatch-zoom e))

(defn handle-key-down [e]
  (let [key (.-key e)
        mod? (or (.-ctrlKey e) (.-metaKey e))
        shift? (.-shiftKey e)]
    (cond
      (and mod? (= key "z") (not shift?))
      (do (.preventDefault e) (undo! app-hist))
      (and mod? (or (and shift? (= key "Z")) (= key "y")))
      (do (.preventDefault e) (redo! app-hist))
      (and mod? (= key "a"))
      (do (.preventDefault e) (store/select-all! app-hist))
      (and (#{"Delete" "Backspace"} key) (seq (:selected (state/present app-hist))))
      (do (.preventDefault e)
          (store/delete-shapes! app-hist (:selected (state/present app-hist)))))))

(defn handle-select-tool [tool-kw]
  (let [md (get tool-registry tool-kw)]
    (store/set-tool! app-hist (machine/initial-state md))
    (reset! tool-ctx {:origin nil :drag-origin nil :start-origin nil
                      :brush nil :brush-origin nil
                      :hit {:shape nil :bounds nil}})))

;; ═══════════════════════════════════════════════════════════════
;; App component — pure rendering
;; ═══════════════════════════════════════════════════════════════

(defui app []
  (let [full-state (uix/use-atom app-hist)
        state (:present full-state)
        {:keys [shapes page/order selected camera tool]} state
        tool-state (uix/use-atom tool-ctx)
        brush (:brush tool-state)
        current-tool (:machine tool)]

    (hooks/use-effect
     (fn []
       (.addEventListener js/window "keydown" handle-key-down)
       (fn [] (.removeEventListener js/window "keydown" handle-key-down)))
     #js [])

    ($ :div
       {:style {:width "100%" :height "100%" :position "relative"
                :overflow "hidden" :background "#fafafa"}}

       ($ infinite-canvas
          {:shapes shapes
           :page-order order
           :selected selected
           :camera camera
           :brush brush
           :on-pointer-down handle-pointer-down
           :on-pointer-move handle-pointer-move
           :on-pointer-up handle-pointer-up
           :on-wheel handle-wheel})

       ;; Status overlay
       ($ :div
          {:style {:position "fixed" :top "8px" :left "8px"
                   :font-size "11px" :color "#d4d4d8"
                   :pointer-events "none" :user-select "none"
                   :font-family "monospace"}}
          (str "shapes:" (count shapes)
               " | undo:" (state/history-depth app-hist)))

       ($ toolbar
          {:current-tool current-tool
           :on-select-tool handle-select-tool
           :can-undo? (state/can-undo? app-hist)
           :can-redo? (state/can-redo? app-hist)
           :on-undo #(undo! app-hist)
           :on-redo #(redo! app-hist)}))))

;; ═══════════════════════════════════════════════════════════════
;; Bootstrap
;; ═══════════════════════════════════════════════════════════════

(defonce root (atom nil))

(defn init! []
  (when-not @root
    (reset! root (uix.dom/create-root (js/document.getElementById "app"))))
  (uix.dom/render-root ($ app) @root))

(defn ^:export main []
  (init!))

(init!)
