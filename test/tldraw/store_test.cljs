(ns tldraw.store-test
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.string :as str]
            [tldraw.state :as state]
            [tldraw.store :as store]))

(defn- fresh-hist []
  (state/create-history {:shapes {} :camera {:x 0 :y 0 :z 1}
                         :tool {:machine :select :state :idle :path [:idle]}
                         :selected #{} :page/order []}))

(deftest test-create-shape
  (testing "Creating a shape adds it to state"
    (let [h (fresh-hist)]
      (store/create-shape! h {:type :rectangle :x 10 :y 20
                              :props {:w 100 :h 50 :color :black}})
      (let [state (state/present h)]
        (is (= 1 (count (:shapes state))))
        (is (= 1 (count (:page/order state))))
        (let [id (first (:page/order state))
              shape (get-in state [:shapes id])]
          (is (string? id))
          (is (str/starts-with? id "shape:"))
          (is (= :rectangle (:type shape)))
          (is (= 10 (:x shape)))
          (is (= 20 (:y shape))))))))

(deftest test-delete-shapes
  (testing "Deleting shapes removes them"
    (let [h (fresh-hist)]
      (store/create-shape! h {:type :rectangle :x 0 :y 0 :props {:w 10 :h 10}})
      (let [id (first (:page/order (state/present h)))]
        (store/delete-shapes! h [id])
        (is (= 0 (count (:shapes (state/present h)))))
        (is (= 0 (count (:page/order (state/present h)))))))))

(deftest test-update-shape
  (testing "Updating shape modifies its properties"
    (let [h (fresh-hist)]
      (store/create-shape! h {:type :rectangle :x 10 :y 20 :props {:w 100 :h 50}})
      (let [id (first (:page/order (state/present h)))]
        (store/update-shape! h id assoc :x 99)
        (is (= 99 (:x (get-in (state/present h) [:shapes id]))))))))

(deftest test-select-shapes
  (testing "Select and deselect shapes"
    (let [h (fresh-hist)]
      (store/create-shape! h {:type :rectangle :x 0 :y 0 :props {:w 10 :h 10}})
      (let [id (first (:page/order (state/present h)))]
        (store/select-shapes! h [id])
        (is (contains? (:selected (state/present h)) id))
        (store/deselect-all! h)
        (is (empty? (:selected (state/present h))))))))

(deftest test-undo-after-crud
  (testing "CRUD operations are undoable"
    (let [h (fresh-hist)]
      (store/create-shape! h {:type :rectangle :x 10 :y 20 :props {:w 100 :h 50}})
      (is (= 1 (count (:shapes (state/present h)))))
      ;; Undo the creation
      (state/undo! h)
      (is (= 0 (count (:shapes (state/present h)))))
      ;; Redo brings it back
      (state/redo! h)
      (is (= 1 (count (:shapes (state/present h))))))))

(deftest test-camera-operations
  (testing "Camera pan and zoom"
    (let [h (fresh-hist)]
      (store/set-camera! h assoc :x 100 :y 200)
      (is (= {:x 100 :y 200 :z 1} (:camera (state/present h))))
      (state/undo! h)
      (is (= {:x 0 :y 0 :z 1} (:camera (state/present h)))))))

(cljs.test/run-tests)
