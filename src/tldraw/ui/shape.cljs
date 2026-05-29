(ns tldraw.ui.shape
  "Shape rendering components. Each shape type renders as an SVG element
   positioned absolutely within the canvas container.
   Screen-space positioning via camera transform.

   Dumb components — they render data, dispatch nothing.
   All business logic lives in tldraw.store and tldraw.tools."

  (:require [uix.core :as uix :refer [$ defui]]
            [tldraw.geometry :as geo]
            [clojure.string :as str]))

;; ─── Color palette ──────────────────────────────────────────────

(def color-map
  {:black        {:fill "#1d1d1d" :stroke "#1d1d1d"}
   :grey         {:fill "#a1a1aa" :stroke "#a1a1aa"}
   :light-violet {:fill "#e4d6ff" :stroke "#c4b5fd"}
   :violet       {:fill "#8b5cf6" :stroke "#7c3aed"}
   :blue         {:fill "#3b82f6" :stroke "#2563eb"}
   :light-blue   {:fill "#a5d8ff" :stroke "#74b9ff"}
   :yellow       {:fill "#fbbf24" :stroke "#f59e0b"}
   :orange       {:fill "#f97316" :stroke "#ea580c"}
   :green        {:fill "#22c55e" :stroke "#16a34a"}
   :light-green  {:fill "#a3e635" :stroke "#84cc16"}
   :light-red    {:fill "#fecaca" :stroke "#f87171"}
   :red          {:fill "#ef4444" :stroke "#dc2626"}
   :white        {:fill "#ffffff" :stroke "#d4d4d8"}})

(def default-color (:black color-map))

(defn- color [kw]
  (get color-map kw default-color))

;; ─── Individual shape renderers ─────────────────────────────────

(defui rectangle-shape [{:keys [shape camera]}]
  (let [{{:keys [color fill size geo]} :props
         x :x y :y w :w h :h} shape
        c (color (or color :black))
        w (or w 100) h (or h 100)
        screen (geo/page->screen camera x y)
        sw (* w (:z camera))
        sh (* h (:z camera))]
    ($ :rect
       {:x (:x screen) :y (:y screen)
        :width sw :height sh
        :fill (:fill c)
        :stroke (:stroke c)
        :stroke-width (max 1 (* 1.5 (:z camera)))
        :rx 0 :ry 0})))

(defui ellipse-shape [{:keys [shape camera]}]
  (let [{{:keys [color fill size]} :props
         x :x y :y} shape
        c (color (or color :black))
        w (or (:w (:props shape)) 100)
        h (or (:h (:props shape)) 100)
        screen (geo/page->screen camera x y)
        sw (* w (:z camera))
        sh (* h (:z camera))
        cx (+ (:x screen) (/ sw 2))
        cy (+ (:y screen) (/ sh 2))]
    ($ :ellipse
       {:cx cx :cy cy
        :rx (/ sw 2) :ry (/ sh 2)
        :fill (if (= fill :none) "transparent" (:fill c))
        :stroke (:stroke c)
        :stroke-width (max 1 (* 1.5 (:z camera)))})))

(defui text-shape [{:keys [shape camera]}]
  (let [{{:keys [color text size font]} :props
         x :x y :y} shape
        c (color (or color :black))
        t (or text "")
        w (or (:w (:props shape)) 200)
        h (or (:h (:props shape)) 40)
        screen (geo/page->screen camera x y)
        sw (* w (:z camera))
        sh (* h (:z camera))
        font-size (max 12 (* 16 (:z camera)))]
    ($ :g {}
       ($ :rect
          {:x (:x screen) :y (:y screen)
           :width sw :height sh
           :fill "transparent"
           :stroke "transparent"})
       ($ :text
          {:x (:x screen) :y (+ (:y screen) font-size)
           :font-size font-size
           :fill (:fill c)
           :font-family "system-ui, sans-serif"}
          t))))

(defui arrow-shape [{:keys [shape camera]}]
  (let [{{:keys [color handles]} :props
         x :x y :y} shape
        c (color (or color :black))
        hx (get-in handles [:start :x] 0)
        hy (get-in handles [:start :y] 0)
        hx2 (get-in handles [:end :x] 100)
        hy2 (get-in handles [:end :y] 100)
        start (geo/page->screen camera (+ x hx) (+ y hy))
        end   (geo/page->screen camera (+ x hx2) (+ y hy2))]
    ($ :line
       {:x1 (:x start) :y1 (:y start)
        :x2 (:x end) :y2 (:y end)
        :stroke (:stroke c)
        :stroke-width (max 2 (* 2 (:z camera)))
        :stroke-linecap "round"})))

(defui draw-shape [{:keys [shape camera]}]
  (let [{{:keys [color points]} :props x :x y :y} shape
        c (color (or color :black))
        pts (or points [])
        d (when (seq pts)
            (str "M " (->> pts
                           (map (fn [[px py]]
                                  (let [s (geo/page->screen camera (+ x px) (+ y py))]
                                    (str (:x s) "," (:y s)))))
                           (clojure.string/join " L "))))]
    (when d
      ($ :path
         {:d d
          :fill "none"
          :stroke (:stroke c)
          :stroke-width (max 2 (* 2 (:z camera)))
          :stroke-linecap "round"
          :stroke-linejoin "round"}))))

;; ─── Selection indicator ────────────────────────────────────────

(defui selection-box [{:keys [shape camera]}]
  (let [bounds (geo/shape-bounds-screen camera shape)]
    ($ :rect
       {:x (- (:x bounds) 2)
        :y (- (:y bounds) 2)
        :width (+ (:w bounds) 4)
        :height (+ (:h bounds) 4)
        :fill "none"
        :stroke "#3b82f6"
        :stroke-width 2
        :stroke-dasharray "4 2"
        :rx 1
        :style {:pointer-events "none"}})))

;; ─── Brush preview ──────────────────────────────────────────────

(defui brush-box [{:keys [brush camera]}]
  (when brush
    (let [{{:keys [x y]} :origin
           {:keys [x bx y by]} :current} brush
          min-x (min x bx) min-y (min y by)
          max-x (max x bx) max-y (max y by)
          screen-origin (geo/page->screen camera min-x min-y)
          screen-size   (geo/page->screen camera max-x max-y)]
      ($ :rect
         {:x (:x screen-origin)
          :y (:y screen-origin)
          :width (- (:x screen-size) (:x screen-origin))
          :height (- (:y screen-size) (:y screen-origin))
          :fill "rgba(59,130,246,0.1)"
          :stroke "#3b82f6"
          :stroke-width 1
          :stroke-dasharray "4 2"
          :style {:pointer-events "none"}}))))

;; ─── Shape dispatcher ───────────────────────────────────────────

(defui shape-component [{:keys [shape camera selected]}]
  (when shape
    ($ :g {:key (:id shape)
           :style {:cursor (case (:type shape) :text "text" "default")}}
       (case (:type shape)
         :rectangle ($ rectangle-shape {:shape shape :camera camera})
         :ellipse   ($ ellipse-shape {:shape shape :camera camera})
         :text      ($ text-shape {:shape shape :camera camera})
         :arrow     ($ arrow-shape {:shape shape :camera camera})
         :draw      ($ draw-shape {:shape shape :camera camera})
         ($ rectangle-shape {:shape shape :camera camera}))
       (when selected
         ($ selection-box {:shape shape :camera camera})))))
