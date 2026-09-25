# obsidianlog-site

The marketing/landing page for ObsidianLog, served at obsidianlog.com.
Plain static HTML/CSS/JS, no build step, no framework.

Separate from the docs site (docs.obsidianlog.com, Mintlify, lives in the
main `ObsidianLog` repo's `docs-site/`) — this repo is just the landing page.

## Files

- `index.html` — the whole page
- `styles.css` — design tokens + layout
- `script.js` — "how it works" tab switching, live GitHub/crates.io stats
- `assets/` — logo files (copied from the main repo's `assets/brand/`)

## Testing locally

No install needed, it's plain static files.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000> in a browser. Stop it with `Ctrl-C`.

Things worth checking before pushing:

- The four "How it works" tabs actually switch content when clicked.
- The FAQ items expand/collapse.
- The stats strip at the bottom fills in real numbers after a second or
  two (GitHub stars, release downloads, crates.io downloads) — if any of
  these silently disappear instead, that number's fetch failed (check the
  browser console).
- Resize the window down to phone width, or use your browser's device
  toolbar (e.g. Chrome DevTools' responsive mode), and check nothing
  overflows horizontally.
- Every link that points at `docs.obsidianlog.com` or
  `github.com/emmaglorypraise/ObsidianLog` actually resolves correctly.

## Deploying (once the domain/hosting is set up)

Planned: Cloudflare Pages, with the domain on Cloudflare DNS, and
Cloudflare Web Analytics for traffic stats. Nothing here depends on that
yet, it's still plain static files that work from any host.
