(ns tldraw.ui.toolbar
  "Toolbar component — tool selection, undo/redo buttons.
   iA Writer-inspired: minimal, keyboard-first, accessible."

  (:require [uix.core :as uix :refer [$ defui]]))

(def tool-icons [[:select "↖"] [:draw-rect "□"] [:hand "✋"]])

(defn- btn-style [active?]
  {:width "36px" :height "36px" :border-radius "8px"
   :border "none"
   :background (if active? "#f0f0f0" "transparent")
   :cursor "pointer"
   :font-size "18px"
   :color (if active? "#1d1d1d" "#8b8b8b")
   :display "flex" :align-items "center" :justify-content "center"
   :transition "background 100ms ease"})

(defn- history-btn-style [enabled?]
  {:width "32px" :height "32px" :border-radius "8px"
   :border "none" :background (if enabled? "transparent" "#f5f5f5")
   :cursor (if enabled? "pointer" "default")
   :font-size "14px" :color (if enabled? "#1d1d1d" "#d4d4d8")
   :display "flex" :align-items "center" :justify-content "center"})

(defui toolbar [{:keys [current-tool on-select-tool can-undo? can-redo?
                        on-undo on-redo]}]
  ($ :div
     {:style {:position "fixed" :bottom "16px" :left "50%"
              :transform "translateX(-50%)" :display "flex" :gap "4px"
              :padding "6px" :background "rgba(255,255,255,0.95)"
              :backdrop-filter "blur(12px)" :border-radius "12px"
              :box-shadow "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)"
              :z-index 1000 :user-select "none"}
      ;; Stop pointer events from leaking to canvas below
      :on-pointer-down (fn [e] (.stopPropagation e))}

     ($ :div
        {:style {:display "flex" :gap "2px" :padding-right "8px"
                 :border-right "1px solid #e5e5e5" :margin-right "4px"}}
        ($ :button
           {:on-click on-undo :disabled (not can-undo?) :aria-label "Undo"
            :title "Undo (Ctrl+Z)" :style (history-btn-style can-undo?)}
           "↩")
        ($ :button
           {:on-click on-redo :disabled (not can-redo?) :aria-label "Redo"
            :title "Redo (Ctrl+Shift+Z)" :style (history-btn-style can-redo?)}
           "↪"))
     (for [[tool icon] tool-icons]
       ($ :button
          {:key (name tool) :on-click #(on-select-tool tool)
           :aria-label (str "Select " (name tool) " tool")
           :aria-pressed (= current-tool tool)
           :title (str (name tool) " tool")
           :style (btn-style (= current-tool tool))}
          icon))))
