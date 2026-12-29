# Location notes for the Building Finder

## Why the app waits for a tap
An app should ask for a permission at the moment the user wants the feature, and say why. A prompt that appears as soon as a page opens is easy to refuse and hard to trust. This starter only asks after Find nearest building is tapped.

## Run the starter
1. In this folder run python serve.py (Windows: py -3 serve.py).
2. Open http://127.0.0.1:8091 in Chrome or Edge. The Console shows one line when app.js has loaded.

## Simulate a location (use this for every screenshot)
1. Open DevTools (F12), then the three-dot menu > More tools > Sensors.
2. Under Location choose Other..., then enter latitude 0 and longitude 0.
3. Tap Find nearest building and allow location for this page when the browser asks.
4. To test an unavailable position, choose Location unavailable in the same Sensors list.

## Test a refusal
Click the site controls icon at the left of the address bar, set Location to Block, then reload and tap the button again. Use the same place to reset the permission afterwards.

## Privacy
- Use only the simulated location in your evidence. Never screenshot, log or submit your real coordinates.
- The finished app keeps the position in memory only. It does not save or send it anywhere.
- Do not add a map service or an API key; the distances are worked out in app.js.
