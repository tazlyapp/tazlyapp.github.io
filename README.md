# Tazly website

A standalone, static landing page for GitHub Pages. It uses plain HTML, CSS, and JavaScript; there is no build step or package installation.

## Preview locally

From PowerShell, run:

```powershell
cd D:\task-planer\Tazly-website
py -m http.server 8000
```

Then open `http://localhost:8000`. There is no npm install or build command.

## Publish on GitHub Pages

1. Copy the contents of this project (including `assets/`) into the root of `tazlyapp/tazlyapp.github.io`.
2. In that repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` (or the default branch), and choose `/(root)`.
4. Save. GitHub Pages will show the website URL after deployment finishes.

## Android download button

The page checks the public `tazlyapp/tazlyapp.github.io` GitHub repository for its latest release and links directly to the first `.apk` asset it finds. If the latest release has no APK, or GitHub’s API is temporarily unavailable, the button opens that repository’s Releases page instead. Keep uploading new APKs as release assets there; the website will pick up the latest one automatically.
