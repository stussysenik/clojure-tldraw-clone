(ns tldraw.machine
  "XState-style hierarchical state machine interpreter.
   Machines are pure data maps. The interpreter is a pure function.
   No mutation, no side effects — just data in, data out.

   Machine shape:
     {:id :machine-name
      :initial :state-a
      :states
      {:state-a {:on {:event-type [{:target :state-b :guard fn? :actions [:kw ...]}]}}
       :state-b {:entry [(fn [ctx event] ...)] ...}}}

   Context carries tool-local data (origins, drag state, etc.)."

  (:require [clojure.set :as set]))

;; ─── Transition resolution ──────────────────────────────────────

(defn- matching-transition
  "Find the first transition whose guard returns truthy for the event.
   Guards receive [context event]."
  [transitions context event]
  (when transitions
    (first
     (for [t transitions
           :when (or (nil? (:guard t))
                     ((:guard t) context event))]
       t))))

;; ─── Action dispatch ────────────────────────────────────────────

(defn- run-actions
  "Run a sequence of action fns against context + event. Returns updated context.
   Actions are keywords looked up in the action-map, or fns called directly."
  [actions context event action-map]
  (reduce
   (fn [ctx action]
     (if (keyword? action)
       (if-let [handler (get action-map action)]
         (handler ctx event)
         ctx)
       (if (fn? action)
         (action ctx event)
         ctx)))
   context
   actions))

;; ─── Hierarchical state resolution ──────────────────────────────

(defn- get-state-def
  "Walk the state path [:select :idle] through the machine definition
   to find the leaf state definition map."
  [machine path]
  (reduce
   (fn [m state-kw]
     (get-in m [:states state-kw]))
   machine
   path))

;; ─── Entry actions ──────────────────────────────────────────────

(defn- run-entry-actions
  "Run :entry actions for the target state when transitioning."
  [machine path context event action-map]
  (let [state-def (get-state-def machine path)]
    (if-let [entry-actions (:entry state-def)]
      (run-actions entry-actions context event action-map)
      context)))

;; ─── Send (the main interpreter) ────────────────────────────────

(defn send
  "Send an event to a state machine. Returns {:machine :state :path :context}.
   - machine-def: the XState map defining states and transitions
   - current: {:machine :kw :state :kw :path [:kw ...] :context {...}}
   - event: {:type :kw ...extra-fields...}
   - action-map: {:keyword handler-fn} for dispatching action keywords

   Pure function — no side effects, no atom mutation."
  [machine-def current event action-map]
  (let [path (or (:path current) [(:state current)])
        state-def (get-state-def machine-def path)
        transitions (:on state-def)
        match (matching-transition (get transitions (:type event)) (:context current) event)]
    (if match
      (let [;; Determine new state path (nil target = stay in current state)
            target (or (:target match) (last path))
            new-path (conj (if (= (count path) 1) [] [(first path)]) target)
            ;; Run transition actions
            ctx-after-transition (run-actions (:actions match) (:context current) event action-map)
            ;; Run entry actions of new state
            ctx-after-entry (run-entry-actions machine-def new-path ctx-after-transition event action-map)]
        {:machine (:id machine-def)
         :state target
         :path new-path
         :context ctx-after-entry})
      ;; No matching transition — stay in current state
      current)))

;; ─── Initial state factory ──────────────────────────────────────

(defn initial-state
  "Create the initial state map for a machine definition."
  [machine-def]
  (let [initial (:initial machine-def)]
    {:machine (:id machine-def)
     :state initial
     :path [initial]
     :context {}}))
