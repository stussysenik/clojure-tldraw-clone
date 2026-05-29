(ns tldraw.schema
  "Malli schemas for OCaml-like correctness in Clojure.
   Every record crossing a module boundary is validated.
   Shapes, camera, tools — all typed."

  (:require [malli.core :as m]
            [malli.error :as me]))

;; ─── Shape types ────────────────────────────────────────────────

(def ShapeType
  "Valid shape type discriminators."
  [:enum :rectangle :ellipse :arrow :text :draw :line :image :frame :group])

(def Color
  [:enum :black :grey :light-violet :violet :blue :light-blue
   :yellow :orange :green :light-green :light-red :red :white])

(def Size [:enum :s :m :l :xl])

(def Font [:enum :draw :sans :serif :mono])

(def Fill [:enum :none :semi :solid :pattern])

(def Geo [:enum :rectangle :ellipse :triangle :diamond :pentagon :hexagon :star :rhombus :arrow-right :arrow-left :arrow-up :arrow-down :x-box :check-box])

;; ─── Shape record ───────────────────────────────────────────────

(def Shape
  "A shape on the canvas. :type determines which props are meaningful.
   :id uses the format 'shape:<uuid>' matching tldraw's branded IDs."
  [:map
   [:id :string]
   [:type ShapeType]
   [:x :double]
   [:y :double]
   [:rotation {:optional true} [:maybe :double]]
   [:opacity {:optional true} [:maybe [:double {:min 0.0 :max 1.0}]]]
   [:is-locked? {:optional true} [:maybe :boolean]]
   [:parent-id {:optional true} [:maybe :string]]
   [:props
    [:map {:closed false}
     [:color {:optional true} Color]
     [:fill {:optional true} Fill]
     [:size {:optional true} Size]
     [:font {:optional true} Font]
     [:geo {:optional true} Geo]
     [:w {:optional true} [:maybe :double]]
     [:h {:optional true} [:maybe :double]]
     [:text {:optional true} [:maybe :string]]
     [:url {:optional true} [:maybe :string]]
     [:spline {:optional true} [:enum :line :cubic]]
     [:handles {:optional true} [:maybe [:map
                                         [:start [:map [:x :double] [:y :double]]]
                                         [:end   [:map [:x :double] [:y :double]]]]]]]]])

;; ─── Camera ─────────────────────────────────────────────────────

(def Camera
  "Camera position and zoom level.
   x,y = page-space offset of the viewport origin.
   z = zoom level (1.0 = 100%)."
  [:map
   [:x :double]
   [:y :double]
   [:z [:double {:min 0.05 :max 32.0}]]])

;; ─── Tool state ─────────────────────────────────────────────────

(def ToolState
  "Current tool machine and state path.
   e.g. {:machine :select :state :idle :path [:select :idle]}"
  [:map
   [:machine :keyword]
   [:state :keyword]
   [:path {:optional true} [:vector :keyword]]])

;; ─── App state (the present map in the undo ring) ───────────────

(def AppState
  "The full application state stored as :present in the undo ring.
   Validated at startup and on every commit boundary."
  [:map
   [:shapes [:map-of :string Shape]]
   [:camera Camera]
   [:tool ToolState]
   [:selected [:set :string]]
   [:page/order [:vector :string]]])

;; ─── Validation helpers ─────────────────────────────────────────

(def shape-validator (m/validator Shape))
(def camera-validator (m/validator Camera))
(def app-state-validator (m/validator AppState))

(defn validate!
  "Validate x against schema. Throws with human-readable errors on failure.
   OCaml-style: fail loudly at the boundary, never let bad data through."
  [schema x label]
  (if-let [err (m/explain schema x)]
    (throw (ex-info (str "Schema violation in " label ": "
                         (me/humanize err))
                    {:schema schema :value x :error err}))
    x))

(defn valid-shape? [shape]
  (shape-validator shape))

(defn valid-camera? [camera]
  (camera-validator camera))
