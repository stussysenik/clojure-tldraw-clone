(ns tldraw.state-test
  (:require [clojure.test :refer [deftest is testing]]
            [tldraw.state :as state]))

(deftest test-undo-ring-creation
  (testing "Create undo ring with initial state"
    (let [h (state/create-history {:shapes {} :camera {:x 0 :y 0 :z 1}})]
      (is (= {:shapes {} :camera {:x 0 :y 0 :z 1}} (state/present h)))
      (is (not (state/can-undo? h)))
      (is (not (state/can-redo? h)))
      (is (= 0 (state/history-depth h))))))

(deftest test-commit-records-history
  (testing "Commit pushes old state to past, clears future"
    (let [h (state/create-history {:count 0})]
      (state/commit! h update :count inc)
      (is (= {:count 1} (state/present h)))
      (is (state/can-undo? h))
      (is (not (state/can-redo? h)))
      (is (= 1 (state/history-depth h))))))

(deftest test-commit-no-op-doesnt-record
  (testing "Commit with identity fn does NOT create history entry"
    (let [h (state/create-history {:count 0})]
      (state/commit! h identity)
      (is (= 0 (state/history-depth h))))))

(deftest test-undo-redo-cycle
  (testing "Undo moves present→future, past→present. Redo reverses."
    (let [h (state/create-history {:count 0})]
      (state/commit! h update :count inc)     ;; count=1, past=[{:count 0}]
      (state/commit! h update :count inc)     ;; count=2, past=[{:count 0} {:count 1}]
      (is (= {:count 2} (state/present h)))
      (is (= 2 (state/history-depth h)))

      ;; Undo once
      (state/undo! h)
      (is (= {:count 1} (state/present h)))
      (is (state/can-undo? h))
      (is (state/can-redo? h))
      (is (= 1 (state/history-depth h)))

      ;; Undo again (back to initial)
      (state/undo! h)
      (is (= {:count 0} (state/present h)))
      (is (not (state/can-undo? h)))
      (is (state/can-redo? h))
      (is (= 0 (state/history-depth h)))

      ;; Undo at boundary does nothing
      (let [result (state/undo! h)]
        (is (nil? result))
        (is (= {:count 0} (state/present h))))

      ;; Redo once
      (state/redo! h)
      (is (= {:count 1} (state/present h)))
      (is (state/can-undo? h))
      (is (state/can-redo? h))

      ;; Redo again
      (state/redo! h)
      (is (= {:count 2} (state/present h)))
      (is (state/can-undo? h))
      (is (not (state/can-redo? h))))))

(deftest test-commit-clears-future
  (testing "New commit after undo clears the future (alternate timeline)"
    (let [h (state/create-history {:count 0})]
      (state/commit! h update :count inc)
      (state/commit! h update :count inc)
      (state/undo! h)
      (state/undo! h)
      (is (= {:count 0} (state/present h)))
      (is (state/can-redo? h))
      (state/commit! h assoc :count 99)
      (is (= {:count 99} (state/present h)))
      (is (not (state/can-redo? h)))
      (is (state/can-undo? h)))))

(cljs.test/run-tests)

(cljs.test/run-tests)
