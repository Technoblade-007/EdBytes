# Focus Timer release notes

Focus Timer is a fictional practice app. These notes are for your release check only; nothing is published to an app store.

## 1.0.1 (2026-12-29)
- T01: Changed `.app` from fixed `width: 420px` to `max-width: 420px; width: 100%` in index.html so 360 px viewports no longer scroll sideways.
- T02: Raised button `min-height` / `min-width` to 48 px and increased padding in index.html so every control meets the 48×48 CSS-pixel touch-target size.
- T03: Added a visible `<label for="minutes">Minutes</label>` in index.html so the field is named at all times.
- T06: Updated `reset()` in app.js to restore the display to the chosen minutes (or 25) instead of leaving a stale countdown value.
- T08 / T09: Fixed the localStorage key mismatch in app.js — the write now uses the same `STORAGE_KEY` (`focus-timer-sessions`) that is read on load, so completed sessions survive a reload.

## 1.0.0
- First practice build: countdown, pause, reset and a count of completed sessions.
