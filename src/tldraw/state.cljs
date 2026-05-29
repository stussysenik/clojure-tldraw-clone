(ns tldraw.state
  "Undo-ring state management — the main deliverable.
   Provides infinite back/forward history via structural sharing.
   Each 'commit!' records the prior state; undo/redo navigates the timeline.

   Data model:
     {:past [...]    ; vector of previous states, oldest first, most recent last
      :present {...} ; current state map
      :future [...]} ; vector of undone states, most recent last

   Why this works: Clojure's persistent data structures share structure.
   Conjoining a map onto the past vector costs ~O(1) regardless of map size.
   Infinite history bounded only by memory.")

;; ─── History atom ───────────────────────────────────────────────

(defn create-history
  "Create an undo-ring atom seeded with initial-state.
   max-history caps the number of undo steps (default 1000).
   Beyond the cap, oldest states are discarded."
  ([initial-state] (create-history initial-state 1000))
  ([initial-state max-history]
   (atom {:past [] :present initial-state :future [] :max max-history})))

;; ─── Core mutations ─────────────────────────────────────────────

(defn commit!
  "Apply f to present state, recording the change for undo.
   f receives the current present and any extra args.
   Only records history when the state actually changes (via not=).
   Caps history at the max configured in create-history."
  [hist f & args]
  (let [old-present (:present @hist)
        new-present (apply f old-present args)]
    (when (not= old-present new-present)
      (swap! hist (fn [h]
                    (let [past' (conj (:past h) old-present)
                          ;; Trim oldest if over max
                          max (:max h)
                          past'' (if (> (count past') max) (subvec past' 1) past')]
                      (-> h
                          (assoc :past past'')
                          (assoc :present new-present)
                          (assoc :future []))))))
    new-present))

(defn undo!
  "Step backward: push present onto future, pop from past to become present.
   Returns the new present state, or nil if already at history start."
  [hist]
  (let [result
        (swap! hist (fn [{:keys [past present future]}]
                      (if (seq past)
                        {:past (pop past)
                         :present (peek past)
                         :future (conj future present)}
                        {:past past :present present :future future})))]
    (when (not= (:present @hist) (:present result))
      (:present result))))

(defn redo!
  "Step forward: push present onto past, pop from future to become present.
   Returns the new present state, or nil if already at history end."
  [hist]
  (let [result
        (swap! hist (fn [{:keys [past present future]}]
                      (if (seq future)
                        {:past (conj past present)
                         :present (peek future)
                         :future (pop future)}
                        {:past past :present present :future future})))]
    (when (not= (:present @hist) (:present result))
      (:present result))))

;; ─── Queries ────────────────────────────────────────────────────

(defn present   [hist] (:present @hist))
(defn can-undo? [hist] (boolean (seq (:past @hist))))
(defn can-redo? [hist] (boolean (seq (:future @hist))))

(defn history-depth
  "Number of undo steps available (past states count)."
  [hist] (count (:past @hist)))

(defn history-summary
  "Returns {:past-count N :future-count N :present-shape-count N} for debugging."
  [hist]
  (let [h @hist]
    {:past-count (count (:past h))
     :future-count (count (:future h))
     :present-shape-count (count (:shapes (:present h)))}))
