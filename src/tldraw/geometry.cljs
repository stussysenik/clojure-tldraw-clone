(ns tldraw.geometry
  "Pure geometric functions: hit-testing, bounds calculation, point transforms.
   Zero side effects. Screen ↔ page coordinate transforms.
   All functions operate on plain maps — stateless DSA."

  (:require [tldraw.schema :refer [Camera]]))

;; ─── Coordinate transforms ──────────────────────────────────────

(defn screen->page
  "Convert screen coordinates to page coordinates given camera."
  [{:keys [x y z] :as _camera} sx sy]
  {:x (/ (- sx x) z)
   :y (/ (- sy y) z)})

(defn page->screen
  "Convert page coordinates to screen coordinates given camera."
  [{:keys [x y z] :as _camera} px py]
  {:x (+ (* px z) x)
   :y (+ (* py z) y)})

;; ─── Bounds ─────────────────────────────────────────────────────

(defn shape-bounds
  "Return {:x :y :w :h} bounding box for a shape in page coordinates."
  [{:keys [x y type props]}]
  (case type
    (:rectangle :ellipse :image :frame)
    (let [w (or (:w props) 100)
          h (or (:h props) 100)]
      {:x x :y y :w w :h h})

    :text
    (let [w (or (:w props) 200)
          h (or (:h props) 40)]
      {:x x :y y :w w :h h})

    (:arrow :line :draw)
    (let [hx (get-in props [:handles :start :x] 0)
          hy (get-in props [:handles :start :y] 0)
          hx2 (get-in props [:handles :end :x] 100)
          hy2 (get-in props [:handles :end :y] 100)
          min-x (min x (+ x hx) (+ x hx2))
          min-y (min y (+ y hy) (+ y hy2))
          max-x (max x (+ x hx) (+ x hx2))
          max-y (max y (+ y hy) (+ y hy2))]
      {:x min-x :y min-y :w (- max-x min-x) :h (- max-y min-y)})

    {:x x :y y :w 100 :h 100}))

(defn shape-bounds-screen
  "Shape bounds in screen coordinates."
  [camera shape]
  (let [{:keys [x y w h]} (shape-bounds shape)
        top-left (page->screen camera x y)
        bottom-right (page->screen camera (+ x w) (+ y h))]
    {:x (:x top-left)
     :y (:y top-left)
     :w (- (:x bottom-right) (:x top-left))
     :h (- (:y bottom-right) (:y top-left))}))

;; ─── Hit-testing ────────────────────────────────────────────────

(defn rect-contains?
  "Does rectangle {:x :y :w :h} contain point {:x :y}?"
  [{:keys [x y w h]} {:keys [x px y py]}]
  (and (>= px x) (<= px (+ x w))
       (>= py y) (<= py (+ y h))))

(defn shapes-at-point
  "Return shapes that contain the given page-coordinate point.
   Returns shapes in reverse draw order (top shape first)."
  [shapes page-order point]
  (->> page-order
       reverse
       (keep #(get shapes %))
       (filter #(rect-contains? (shape-bounds %) point))))

(defn shape-at-point
  "Top-most shape at point, or nil."
  [shapes page-order point]
  (first (shapes-at-point shapes page-order point)))

;; ─── Selection bounds ───────────────────────────────────────────

(defn selection-bounds
  "Compute the union bounding box of a collection of shapes."
  [shapes]
  (when (seq shapes)
    (let [bounds (map shape-bounds shapes)
          min-x (apply min (map :x bounds))
          min-y (apply min (map :y bounds))
          max-x (apply max (map #(+ (:x %) (:w %)) bounds))
          max-y (apply max (map #(+ (:y %) (:h %)) bounds))]
      {:x min-x :y min-y :w (- max-x min-x) :h (- max-y min-y)})))

;; ─── Brush selection ────────────────────────────────────────────

(defn shapes-in-rect
  "Return shapes that intersect the given rectangle."
  [shapes page-order {:keys [x y w h]}]
  (let [rx x ry y rw w rh h]
    (->> page-order
         (keep #(get shapes %))
         (filter (fn [shape]
                   (let [{:keys [x sx y sy w sw h sh]} (shape-bounds shape)]
                     (and (< sx (+ rx rw))
                          (> (+ sx sw) rx)
                          (< sy (+ ry rh))
                          (> (+ sy sh) ry))))))))

;; ─── Snap / grid ────────────────────────────────────────────────

(def grid-size 20)

(defn snap-point
  "Snap a point to the nearest grid intersection."
  [px py]
  (let [snap grid-size]
    {:x (* snap (Math/round (/ (double px) snap)))
     :y (* snap (Math/round (/ (double py) snap)))}))
