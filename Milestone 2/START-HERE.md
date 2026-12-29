# Start Here

## Quick open (no server)

1. Unzip the folder.
2. Double-click `index.html` (or right-click → Open with → Chrome / Edge).
3. Open DevTools (F12) → toggle device toolbar → set size to **360 × 800**.

## Local static server (recommended)

```bash
# From the project folder
npx serve .
# or
python -m http.server 8080
```

Then open the URL shown (e.g. `http://localhost:3000` or `http://localhost:8080`).

## In VS Code

1. Open the unzipped folder in VS Code (`File → Open Folder`).
2. Install the “Live Server” extension (optional but handy).
3. Right-click `index.html` → “Open with Live Server”, **or** simply open `index.html` and use the built-in Simple Browser / external Chrome.
4. Use DevTools device mode at 360×800 to verify the mobile layout.
