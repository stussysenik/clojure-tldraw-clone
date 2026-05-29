(ns tldraw.geometry-test
  (:require [clojure.test :refer [deftest is testing]]
            [tldraw.geometry :as geo]))

(deftest test-screen-page-conversion
  (testing "Screen ↔ page coordinate conversion"
    (let [cam {:x 100 :y 200 :z 2.0}
          page (geo/screen->page cam 300 400)]
      (is (= {:x 100 :y 100} page))
      (let [screen (geo/page->screen cam (:x page) (:y page))]
        (is (= {:x 300 :y 400} screen))))))

(deftest test-shape-bounds-rectangle
  (testing "Rectangle bounds calculation"
    (let [shape {:type :rectangle :x 10 :y 20 :props {:w 100 :h 50}}
          bounds (geo/shape-bounds shape)]
      (is (= {:x 10 :y 20 :w 100 :h 50} bounds)))))

(deftest test-shape-bounds-default
  (testing "Unknown shape type gets default bounds"
    (let [shape {:type :unknown :x 5 :y 5 :props {}}
          bounds (geo/shape-bounds shape)]
      (is (= {:x 5 :y 5 :w 100 :h 100} bounds)))))

(deftest test-rect-contains
  (testing "Rectangle containment"
    (let [rect {:x 0 :y 0 :w 100 :h 100}]
      (is (geo/rect-contains? rect {:x 50 :y 50}))
      (is (geo/rect-contains? rect {:x 0 :y 0}))
      (is (geo/rect-contains? rect {:x 100 :y 100}))
      (is (not (geo/rect-contains? rect {:x -1 :y 50})))
      (is (not (geo/rect-contains? rect {:x 50 :y 101}))))))

(deftest test-shapes-at-point
  (testing "Hit-testing shapes at point (reverse order = top first)"
    (let [shapes {"a" {:type :rectangle :x 0 :y 0 :props {:w 50 :h 50}}
                  "b" {:type :rectangle :x 25 :y 25 :props {:w 50 :h 50}}}
          order ["a" "b"]
          result (geo/shapes-at-point shapes order {:x 30 :y 30})]
      (is (= 2 (count result)))
      (is (= "b" (:id (first result))))  ;; b is on top (last in order)
      (is (= "a" (:id (second result)))))))

(deftest test-shape-at-point
  (testing "Top shape at point"
    (let [shapes {"a" {:type :rectangle :x 0 :y 0 :props {:w 50 :h 50}}
                  "b" {:type :rectangle :x 25 :y 25 :props {:w 50 :h 50}}}
          order ["a" "b"]
          result (geo/shape-at-point shapes order {:x 30 :y 30})]
      (is (= "b" (:id result))))))

(deftest test-shapes-in-rect
  (testing "Shapes intersecting a rectangle"
    (let [shapes {"a" {:type :rectangle :x 0 :y 0 :props {:w 20 :h 20}}
                  "b" {:type :rectangle :x 100 :y 100 :props {:w 50 :h 50}}
                  "c" {:type :rectangle :x 10 :y 10 :props {:w 30 :h 30}}}
          order ["a" "b" "c"]
          result (geo/shapes-in-rect shapes order {:x 0 :y 0 :w 40 :h 40})]
      (is (= 2 (count result)))
      (is (some #(= "a" (:id %)) result))
      (is (some #(= "c" (:id %)) result))
      (is (not (some #(= "b" (:id %)) result))))))

(deftest test-selection-bounds
  (testing "Union bounds of multiple shapes"
    (let [shapes [{:type :rectangle :x 0 :y 0 :props {:w 10 :h 10}}
                  {:type :rectangle :x 90 :y 90 :props {:w 10 :h 10}}]
          bounds (geo/selection-bounds shapes)]
      (is (= {:x 0 :y 0 :w 100 :h 100} bounds)))))

(cljs.test/run-tests)
