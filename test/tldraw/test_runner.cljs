(ns tldraw.test-runner
  (:require [cljs.test :refer [run-tests]]
            tldraw.state-test
            tldraw.geometry-test
            tldraw.machine-test
            tldraw.store-test))

(enable-console-print!)

(run-tests 'tldraw.state-test
           'tldraw.geometry-test
           'tldraw.machine-test
           'tldraw.store-test)
