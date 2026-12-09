# ProcLogic website

Source of [www.proclogic.be](https://www.proclogic.be), the marketing site for
ProcLogic: an open-source platform for Belgian public procurement that people use
in the web app and AI agents use through MCP and a REST API.

| Repository | What it is |
|---|---|
| [proclogic_api](https://github.com/eludum/proclogic_api) | Backend: data pipeline, REST API, MCP server, agent access and billing |
| [proclogic_app](https://github.com/eludum/proclogic_app) | Web app at app.proclogic.be |
| this repo | Marketing site (Next.js, deployed on Vercel) |

## Run it

```bash
pnpm install
STRIPE_SECRET_KEY=sk_test_... pnpm dev
```

`STRIPE_SECRET_KEY` is only used by `/api/checkout_sessions`, which sells the
Managed plan. Any test key works locally.

## Licence

MIT. The site started from a Tremor template; see [LICENSE.md](LICENSE.md).
