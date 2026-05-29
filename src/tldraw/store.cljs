(ns tldraw.store
  "Record store — CRUD for shapes backed by the undo-ring atom.
   Every mutation is a pure function applied via state/commit!,
   so every state change is automatically undoable.

   Design: the store does NOT own the atom. It receives hist as an argument.
   This is dependency injection — pure, testable, no global state."

  (:require [tldraw.state :refer [commit! present]]
            [tldraw.schema :refer [valid-shape?]]
            [clojure.set :as set]))

;; ─── ID generation ──────────────────────────────────────────────

(def ^:private counter (atom 0))

(defn- next-id
  "Generate a unique shape ID: 'shape:<timestamp>-<counter>'"
  []
  (str "shape:" (.now js/Date) "-" (swap! counter inc)))

;; ─── Shape CRUD (pure functions on the state map) ───────────────

(defn- create-shape-pure
  "Add a shape to the state map. Returns updated state map."
  [state shape]
  (let [shape-with-id (merge {:id (or (:id shape) (next-id))
                              :rotation 0
                              :opacity 1.0}
                             shape)]
    (-> state
        (assoc-in [:shapes (:id shape-with-id)] shape-with-id)
        (update :page/order conj (:id shape-with-id)))))

(defn- update-shape-pure
  "Update a shape's properties in the state map."
  [state id f & args]
  (if-let [shape (get-in state [:shapes id])]
    (let [updated (apply f shape args)]
      (assoc-in state [:shapes id] updated))
    state))

(defn- delete-shapes-pure
  "Remove shapes by ids from the state map."
  [state ids]
  (let [id-set (set ids)]
    (-> state
        (update :shapes #(apply dissoc % ids))
        (update :page/order #(remove id-set %))
        (update :selected set/difference id-set))))

(defn- set-selected-pure
  "Set the selection to the given shape ids."
  [state ids]
  (assoc state :selected (set ids)))

(defn- toggle-selected-pure
  "Toggle a shape id in the selection set."
  [state id]
  (update state :selected
          (fn [sel]
            (if (contains? sel id)
              (disj sel id)
              (conj sel id)))))

(defn- set-camera-pure
  "Update camera position/zoom."
  [state f & args]
  (update state :camera #(apply f % args)))

(defn- set-tool-pure
  "Transition to a new tool state."
  [state tool-state]
  (assoc state :tool tool-state))

(defn- reorder-shapes-pure
  "Set the full page order vector."
  [state order]
  (assoc state :page/order order))

;; ─── Public API (commits through undo-ring) ─────────────────────

(defn create-shape!
  "Create a shape, recording history."
  [hist shape]
  (commit! hist create-shape-pure shape))

(defn update-shape!
  "Update a shape by id, recording history."
  [hist id f & args]
  (apply commit! hist update-shape-pure id f args))

(defn delete-shapes!
  "Delete shapes by ids, recording history."
  [hist ids]
  (commit! hist delete-shapes-pure ids))

(defn select-shapes!
  "Set the current selection."
  [hist ids]
  (commit! hist set-selected-pure ids))

(defn toggle-selection!
  "Toggle a shape in/out of selection."
  [hist id]
  (commit! hist toggle-selected-pure id))

(defn select-all!
  "Select all shapes on the current page."
  [hist]
  (let [all-ids (get-in (present hist) [:page/order])]
    (commit! hist set-selected-pure all-ids)))

(defn deselect-all!
  "Clear selection."
  [hist]
  (commit! hist set-selected-pure []))

(defn set-camera!
  "Update the camera, recording history."
  [hist f & args]
  (apply commit! hist set-camera-pure f args))

(defn set-tool!
  "Set the current tool machine state, recording history."
  [hist tool-state]
  (commit! hist set-tool-pure tool-state))

(defn bring-to-front!
  "Bring selected shapes to front of draw order."
  [hist]
  (let [state (present hist)
        selected (:selected state)
        new-order (->> (:page/order state)
                       (remove selected)
                       (concat selected)
                       vec)]
    (commit! hist reorder-shapes-pure new-order)))

(defn send-backward!
  "Send selected shapes backward in draw order."
  [hist]
  (let [state (present hist)
        selected (:selected state)
        new-order (->> (:page/order state)
                       (remove selected)
                       vec
                       (#(concat (take 1 %) selected (drop 1 %)))
                       vec)]
    (commit! hist reorder-shapes-pure new-order)))

;; ─── Queries ────────────────────────────────────────────────────

(defn get-shape [hist id]
  (get-in (present hist) [:shapes id]))

(defn get-shapes [hist ids]
  (keep #(get-shape hist %) ids))

(defn all-shapes [hist]
  (vals (:shapes (present hist))))

(defn selected-shapes [hist]
  (let [state (present hist)]
    (keep #(get-in state [:shapes %]) (:selected state))))

(defn get-camera [hist]
  (:camera (present hist)))

(defn get-tool [hist]
  (:tool (present hist)))
