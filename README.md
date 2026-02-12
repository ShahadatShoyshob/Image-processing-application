# Image Processing Application (p5.js + ml5.js)

A university coursework project: an interactive **web-based image processing application** built with **p5.js** and **ml5.js**.  
It captures live video from the webcam and displays a **grid of processed views** (grayscale, RGB channels, thresholding, HSV/CMY colour spaces, etc.). Some effects include adjustable parameters (e.g., threshold sliders), and the project also contains a **creative extension** using face detection.

---

## Features

- Live **webcam capture** (real-time processing)
- Multiple processing views shown as a **grid**
- Image operations including:
  - Grayscale + brightness
  - RGB channel separation
  - Thresholding on channels and average intensity
  - HSV colour-space conversion
  - CMY / inverted colour effect
  - Webcam “repeat” view (pattern/tile style)
- UI controls:
  - Click a grid tile to select it
  - Sliders for threshold-based effects
  - Buttons for face-effect modes (Task 13)
- Creative extension: **emoji overlay** on detected face (when enabled)

---

## How to Run

### Option A (Recommended): VS Code Live Server
Webcam access usually requires a local server.

1. Open the project folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. Allow webcam permission in your browser

### Option B: Python simple server
From the project folder:

```bash
python -m http.server 8000
```

Then open in your browser:
- `http://localhost:8000/`

---

## Controls / UI

- **Click** a grid tile to select it and show options on the top-right.
- For threshold tiles, use the **slider** to adjust the threshold value.
- For the face-effect tile, use the **buttons (1–5)** to switch modes.

Keyboard shortcuts are mapped for some grid tiles (see `grid.js`).

---

## Face Detection (Task 13) Notes

This project uses **ml5 FaceMesh**.  
If face detection is not running, open `imageProcessing.js` and enable detection by uncommenting the line below inside `setupImageProcessing()`:

```js
// faceMesh.detectStart(webcam, gotFaces);
```

Face-effect modes (buttons 1–5) include:
1. Greyscale face region
2. Blurred face region
3. CMY / inverted colours on face region
4. Greyscale-style alternative processing on face region
5. **Creative extension:** emoji overlay on the detected face

---

## Project Files

```
Image processing application (Final)/
├─ index.html                 # Loads p5.js, ml5.js and project scripts
├─ style.css                  # UI styling
├─ sketch.js                  # Main p5 sketch (canvas + drawing + UI)
├─ grid.js                    # Grid layout + tile naming/keys
├─ options.js                 # Options panel (sliders/buttons)
├─ imageProcessing.js         # Image processing pipeline + FaceMesh logic
├─ p5.min.js                  # p5.js library (local)
├─ ml5.min.js                 # ml5.js library (local)
└─ Image Processing Commentary_1.pdf
```

---

## Libraries Used

- **p5.js** (creative coding / canvas / pixel access)
- **ml5.js** (FaceMesh for face detection)
- Browser APIs for webcam access (via p5 capture)
