# Startup Aims

A tiny page that shows your aims for the current quarter every time Chrome starts.
No backend, no account: aims are saved in your browser's `localStorage`.

**Live:** https://evjeny.github.io/StartupAims/

## Use

1. Open the page and click **⚙** (top-right).
2. Type one aim per line, then **Save** (or Ctrl+Enter).
3. Chrome → Settings → **On startup** → *Open a specific page or set of pages* → add the URL above.

Optional: install it as an app via the install icon in Chrome's address bar.

> Aims are stored per browser profile. Clearing this site's data erases them.

## Develop

Plain static files, no build step:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
