# PASS Checklist

- [ ] **Custom app name & Home welcome (360×800)**  
  Open `index.html` in Chrome/Edge DevTools at 360×800. Title shows “ClassFlow”. Home screen has a clear welcome message.

- [ ] **`showScreen()` + `aria-current="page"`**  
  Clicking Home / Timetable shows only the matching screen and sets `aria-current="page"` on the active tab (inspect in Elements).

- [ ] **Sorted `renderTimetable()`**  
  Timetable list is ordered earliest → latest (09:00 → 10:30 → 13:00 → 15:15) even though the source array is out of order.

- [ ] **Back button returns to Home without reload**  
  Go Home → Timetable, then press the browser Back button. You return to Home with no full page reload; `aria-current` updates correctly.
