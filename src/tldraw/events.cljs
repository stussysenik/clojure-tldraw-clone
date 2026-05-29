(ns tldraw.events
  "Pointer and keyboard event handling.
   Translates raw browser events into normalized event maps
   consumable by the XState machine interpreter.

   Event shape: {:type :pointer-down/:pointer-move/:pointer-up/:key-down
                 :point {:x page-x :y page-y}
                 :hit {:shape shape-map :bounds bounds-map}
                 :modifiers #{:shift :alt :ctrl :meta}}"

  (:require [tldraw.geometry :as geo]))

;; ─── Modifier keys ──────────────────────────────────────────────

(defn- modifiers
  "Extract active modifier keys from a browser event."
  [e]
  (cond-> #{}
    (.-shiftKey e) (conj :shift)
    (.-altKey e)   (conj :alt)
    (.-ctrlKey e)  (conj :ctrl)
    (.-metaKey e)  (conj :meta)))

;; ─── Event constructors ─────────────────────────────────────────

(defn pointer-event
  "Create a normalized pointer event from a browser MouseEvent.
   camera is the current camera map {:x :y :z}."
  [type e camera shapes page-order]
  (let [sx (.-clientX e)
        sy (.-clientY e)
        page-point (geo/screen->page camera sx sy)
        shape (geo/shape-at-point shapes page-order page-point)]
    {:type type
     :point page-point
     :screen-point {:x sx :y sy}
     :hit {:shape shape
           :bounds (when shape (geo/shape-bounds shape))}
     :modifiers (modifiers e)
     :button (.-button e)}))

(defn key-event
  "Create a normalized keyboard event from a browser KeyboardEvent."
  [type e]
  {:type type
   :key (.-key e)
   :code (.-code e)
   :modifiers (modifiers e)})

;; ─── Camera manipulation helpers ────────────────────────────────

(defn camera-zoom
  "Return new camera state after zooming by delta at a screen point."
  [{:keys [x y z] :as camera} screen-x screen-y delta]
  (let [new-z (max 0.05 (min 32.0 (* z delta)))
        factor (- (/ new-z z) 1.0)]
    {:x (- x (* screen-x factor))
     :y (- y (* screen-y factor))
     :z new-z}))

(defn camera-pan
  "Return new camera state after panning by dx,dy in screen space."
  [{:keys [x y z] :as camera} dx dy]
  {:x (+ x dx)
   :y (+ y dy)
   :z z})
