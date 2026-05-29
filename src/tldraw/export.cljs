(ns tldraw.export
  "SVG/PNG export from the canvas state. Pure data → SVG string.
   No browser dependency for SVG generation — just string building."

  (:require [tldraw.geometry :as geo]))

(defn shapes->svg
  "Convert a collection of shapes into an SVG string.
   Returns an <svg> element wrapping all shape representations."
  [shapes]
  (let [bounds (geo/selection-bounds shapes)
        {:keys [x y w h]} (or bounds {:x 0 :y 0 :w 800 :h 600})
        pad 20
        vb-x (- x pad) vb-y (- y pad)
        vb-w (+ w (* 2 pad)) vb-h (+ h (* 2 pad))
        elements (for [shape shapes]
                   (case (:type shape)
                     :rectangle
                     (let [{{:keys [w h color]} :props sx :x sy :y} shape]
                       (str "<rect x=\"" sx "\" y=\"" sy "\" width=\"" (or w 100) "\" height=\"" (or h 100)
                            "\" fill=\"" (or color "#1d1d1d") "\" />"))
                     :ellipse
                     (let [{{:keys [w h color]} :props sx :x sy :y} shape]
                       (str "<ellipse cx=\"" (+ sx (/ (or w 100) 2)) "\" cy=\"" (+ sy (/ (or h 100) 2))
                            "\" rx=\"" (/ (or w 100) 2) "\" ry=\"" (/ (or h 100) 2)
                            "\" fill=\"" (or color "#1d1d1d") "\" />"))
                     :text
                     (let [{{:keys [text color]} :props sx :x sy :y} shape]
                       (str "<text x=\"" sx "\" y=\"" (+ sy 16) "\" fill=\"" (or color "#1d1d1d")
                            "\" font-family=\"system-ui\">" (or text "") "</text>"))
                     :arrow
                     (let [{{:keys [color handles]} :props sx :x sy :y} shape
                           hx (get-in handles [:start :x] 0) hy (get-in handles [:start :y] 0)
                           hx2 (get-in handles [:end :x] 100) hy2 (get-in handles [:end :y] 100)]
                       (str "<line x1=\"" (+ sx hx) "\" y1=\"" (+ sy hy)
                            "\" x2=\"" (+ sx hx2) "\" y2=\"" (+ sy hy2)
                            "\" stroke=\"" (or color "#1d1d1d") "\" stroke-width=\"2\" />"))
                     ""))
        svg (str "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\""
                 vb-x " " vb-y " " vb-w " " vb-h "\" width=\"" vb-w "\" height=\"" vb-h "\">"
                 (clojure.string/join "\n" elements)
                 "</svg>")]
    svg))

(defn download-svg!
  "Trigger browser download of the SVG file."
  [svg-str filename]
  (let [blob (js/Blob. #js [svg-str] #js {:type "image/svg+xml"})
        url  (.createObjectURL js/URL blob)
        link (.createElement js/document "a")]
    (set! (.-href link) url)
    (set! (.-download link) (or filename "tldraw-export.svg"))
    (.click link)
    (.revokeObjectURL js/URL url)))
