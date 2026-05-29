(ns tldraw.machine-test
  (:require [clojure.test :refer [deftest is testing]]
            [tldraw.machine :as machine]))

(def simple-machine
  {:id :test-machine
   :initial :idle
   :states
   {:idle {:on {:start {:target :running :actions [:log-start]}}}
    :running {:on {:stop {:target :idle :actions [:log-stop]}}
              :entry [(fn [ctx e] (assoc ctx :entered true))]}}})

(defn- test-action-map []
  {:log-start (fn [ctx _] (assoc ctx :started true))
   :log-stop  (fn [ctx _] (assoc ctx :stopped true))})

(deftest test-initial-state
  (testing "Initial state from machine definition"
    (let [initial (machine/initial-state simple-machine)]
      (is (= :test-machine (:machine initial)))
      (is (= :idle (:state initial)))
      (is (= [:idle] (:path initial)))
      (is (= {} (:context initial))))))

(deftest test-send-transitions
  (testing "Send event triggers transition"
    (let [initial (machine/initial-state simple-machine)
          result (machine/send simple-machine initial
                               {:type :start}
                               (test-action-map))]
      (is (= :running (:state result)))
      (is (= :test-machine (:machine result)))
      (is (= [:running] (:path result)))
      (is (= {:started true :entered true} (:context result))))))

(deftest test-send-runs-entry-actions
  (testing "Entry actions run on transition"
    (let [initial (machine/initial-state simple-machine)
          result (machine/send simple-machine initial
                               {:type :start}
                               (test-action-map))]
      (is (true? (:entered (:context result)))))))

(deftest test-send-no-match-stays
  (testing "Unmatched event leaves state unchanged"
    (let [initial (machine/initial-state simple-machine)
          result (machine/send simple-machine initial
                               {:type :unknown-event}
                               (test-action-map))]
      (is (= :idle (:state result)))
      (is (= initial result)))))

(deftest test-send-guard-prevents
  (testing "Guarded transition doesn't fire when guard returns false"
    (let [guarded-machine
          {:id :guarded
           :initial :idle
           :states
           {:idle {:on {:click [{:target :active :guard (fn [_ e] (> (:x e) 100))}]}}
            :active {:on {:click {:target :idle}}}}}
          initial (machine/initial-state guarded-machine)
          ;; Event below threshold — guard returns false
          result (machine/send guarded-machine initial
                               {:type :click :x 50}
                               {})]
      (is (= :idle (:state result)))
      ;; Event above threshold — guard returns true
      (let [result2 (machine/send guarded-machine initial
                                  {:type :click :x 150}
                                  {})]
        (is (= :active (:state result2)))))))

(cljs.test/run-tests)
