# Agent notes

- Astro 7 with `output: 'server'` and @astrojs/node standalone; started with `node ./dist/server/entry.mjs`.
- Pages that should be static can export `prerender = true`.
- Deployed on Figala; `figala.toml` is the configuration. Health: `GET /health` answers 200.
- Never commit secrets or `.env` files; set variables with `figala env set` (secrets are encrypted).
- Deploy: push to the default branch. Logs: `figala logs`; status: `figala status`.
