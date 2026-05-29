(ns tldraw.tools
  "Tool statecharts — pure data maps. Transitions are vectors of maps."

  (:require [tldraw.geometry :as geo]))

(def select-machine
  {:id :select :initial :idle
   :states
   {:idle
    {:entry [(fn [ctx _] (assoc ctx :brush nil :drag-origin nil))]
     :on {:pointer-down
          [{:target :pointing-shape :guard (fn [{:keys [hit]} _] (some? (:shape hit)))}
           {:target :pointing-canvas :guard (fn [{:keys [hit]} _] (nil? (:shape hit)))}]}}
    :pointing-shape
    {:entry [(fn [ctx e] (assoc ctx :origin (:point e)))]
     :on {:pointer-up   [{:target :idle :actions [:select-shape]}]
          :pointer-move [{:target :translating
                          :guard (fn [{:keys [origin]} e]
                                   (let [{:keys [x y]} (:point e)]
                                     (and (> (Math/abs (- x (:x origin))) 3)
                                          (> (Math/abs (- y (:y origin))) 3))))}]}}
    :pointing-canvas
    {:entry [(fn [ctx e] (assoc ctx :origin (:point e)))]
     :on {:pointer-up   [{:target :idle :actions [:deselect-all]}]
          :pointer-move [{:target :brushing
                          :guard (fn [{:keys [origin]} e]
                                   (let [{:keys [x y]} (:point e)]
                                     (and (> (Math/abs (- x (:x origin))) 3)
                                          (> (Math/abs (- y (:y origin))) 3))))}]}}
    :translating
    {:entry [(fn [ctx e] (let [{:keys [x y]} (:point e)] (assoc ctx :drag-origin {:x x :y y})))]
     :on {:pointer-up   [{:target :idle :actions [:commit-translate]}]
          :pointer-move [{:actions [:translate-shapes]}]}}
    :brushing
    {:entry [(fn [ctx e] (assoc ctx :brush-origin (:point e)))]
     :on {:pointer-up   [{:target :idle :actions [:commit-brush]}]
          :pointer-move [{:actions [:update-brush]}]}}}})

(def draw-rect-machine
  {:id :draw-rect :initial :idle
   :states
   {:idle
    {:on {:pointer-down [{:target :pointing :actions [:set-rect-origin]}]}}
    :pointing
    {:on {:pointer-up   [{:target :idle :actions [:create-rect]}]
          :pointer-move [{:actions [:preview-rect]}]}}}})

(def hand-machine
  {:id :hand :initial :idle
   :states
   {:idle
    {:on {:pointer-down [{:target :panning :actions [:set-pan-origin]}]}}
    :panning
    {:on {:pointer-up   [{:target :idle}]
          :pointer-move [{:actions [:pan-camera]}]}}}})

(def tool-registry
  {:select   select-machine
   :draw-rect draw-rect-machine
   :hand     hand-machine})
