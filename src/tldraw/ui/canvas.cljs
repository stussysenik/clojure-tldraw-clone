(ns tldraw.ui.canvas
  "Infinite canvas — main drawing surface.
   Uses native DOM event listeners for pointer/keyboard (bypassing React's
   synthetic events which reject dispatched/non-bubbled events).
   React handles rendering only — data → DOM."

  (:require [uix.core :as uix :refer [$ defui]]
            [uix.hooks.alpha :as hooks]
            [tldraw.ui.shape :refer [shape-component brush-box]]))

(defui infinite-canvas [{:keys [shapes page-order selected camera brush
                                on-pointer-down on-pointer-move on-pointer-up
                                on-wheel]}]
  (let [container-ref (uix/use-ref nil)]

    ;; Attach native DOM event listeners — React synthetic events reject
    ;; non-trusted (dispatched) events and don't handle pointer capture well.
    ;; This is the "dumb UI" pattern: rendering is React, input is platform.
    (hooks/use-effect
     (fn []
       (when-let [el @container-ref]
          (let [down  (fn [e]
                        (try (.setPointerCapture el (.-pointerId e))
                             (catch js/Error _))
                        (.preventDefault e)
                        (on-pointer-down e))
               move  (fn [e] (.preventDefault e) (on-pointer-move e))
               up    (fn [e] (.preventDefault e) (on-pointer-up e))
               wheel (fn [e]
                       (.preventDefault e)
                       (on-wheel e))
               ;; Prevent touch scrolling/zooming
               touch-prevent (fn [e] (.preventDefault e))]
           (.addEventListener el "pointerdown" down)
           (.addEventListener el "pointermove" move)
           (.addEventListener el "pointerup" up)
           (.addEventListener el "wheel" wheel #js {:passive false})
           (.addEventListener el "touchstart" touch-prevent #js {:passive false})
           (.addEventListener el "touchmove" touch-prevent #js {:passive false})
           (.addEventListener el "gesturestart" touch-prevent)
           (.addEventListener el "gesturechange" touch-prevent)
           ;; Cleanup
           (fn []
             (.removeEventListener el "pointerdown" down)
             (.removeEventListener el "pointermove" move)
             (.removeEventListener el "pointerup" up)
             (.removeEventListener el "wheel" wheel)
             (.removeEventListener el "touchstart" touch-prevent)
             (.removeEventListener el "touchmove" touch-prevent)
             (.removeEventListener el "gesturestart" touch-prevent)
             (.removeEventListener el "gesturechange" touch-prevent)))))
     #js [on-pointer-down on-pointer-move on-pointer-up on-wheel])

    ($ :div
       {:ref container-ref
        :style {:width "100%" :height "100%" :overflow "hidden"
                :touch-action "none"
                :cursor (case (:machine camera) :hand "grab" :draw-rect "crosshair" "default")}}

       ($ :svg
          {:style {:width "100%" :height "100%" :display "block" :overflow "visible"}}

          ;; Shapes in page order (back to front)
          (for [id page-order
                :let [shape (get shapes id)]
                :when shape]
            ($ shape-component
               {:key id :shape shape :camera camera
                :selected (contains? selected id)}))

          ;; Brush preview / rect preview
          ($ brush-box {:brush brush :camera camera})))))
