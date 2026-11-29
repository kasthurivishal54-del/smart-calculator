# SmartCalc — Smart Calculator

A responsive, front-end demonstration website for a Smart Calculator college project.

## Features
- Addition, subtraction, multiplication and division
- Decimal number support
- Percentage calculations (for example `15% of 2400` can be entered as `2400 × 15%`)
- Calculation preview and result display
- Recent activity and full calculation history
- Eight preloaded, fixed sample history records
- Keyboard support (`0–9`, operators, `%`, Enter, Backspace, Escape)
- Responsive layout for desktop, tablet and mobile

## Run locally
1. Extract the ZIP file.
2. Open the `smart-calculator` folder.
3. Double-click `index.html`, or open it in Chrome/Edge.

No installation, backend, database, or API key is required.

## Deploy online
### GitHub Pages
1. Create a new public GitHub repository, for example `smart-calculator`.
2. Upload the contents of this folder (keep `index.html`, `style.css`, and `script.js` at the repository root).
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the website. The public URL will appear in the Pages section.

### Netlify
Drag and drop the extracted project folder into Netlify's manual deploy area.

## Important project note
This is a **sample/demo website**. The eight history entries are fixed simulated demonstration data, not real user records. New calculations work in the browser and are added to the visible history for the current page session only. Refreshing the page restores the original sample records. No data is sent to a server or stored in a database.

## Project structure
```
smart-calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```
