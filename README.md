# My AI Image Studio — GitHub Pages frontend

This repository contains the static website interface for an image-to-image studio.

## Publish on GitHub Pages
1. Upload `index.html`, `style.css`, and `script.js` to the repository root.
2. Open **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

## Important
This is the website frontend only. GitHub Pages cannot run Python, load a GPU model, or securely store API secrets. The Generate button currently validates the photo and prompt, then explains that a backend/API must be connected. A real image-to-image service needs a separate backend and a model/API with available compute. Free compute and free generation are not guaranteed. Do not put private API tokens in browser JavaScript.

The page previews the selected photo locally in the browser; it does not upload or store it.
