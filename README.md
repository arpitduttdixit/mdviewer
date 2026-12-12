# Markdown viewer

Open `index.html` in a browser. Drop a Markdown file anywhere on the page or choose **Open file**. No installation, server, or build step is required.

Supports headings, lists, links, code blocks, blockquotes, and tables. Files stay in your browser and are not stored or uploaded. Images and embedded media are disabled to avoid remote requests and because local relative assets are unavailable through a single file selection. Links open in a new tab when clicked.

The app bundles Marked 15.0.12 (MIT) and DOMPurify 3.3.3 (Apache-2.0 OR MPL-2.0) in `vendor/`, with their licenses. Markdown HTML is sanitized before display.

## GitHub Pages

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. Push to `main` (or manually run **Deploy to GitHub Pages** from the Actions tab) to publish the site at https://arpitduttdixit.github.io/mdviewer/.

The workflow publishes only the static application files and bundled libraries; no build or package installation is needed.
