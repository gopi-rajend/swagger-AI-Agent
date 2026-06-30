# Swagger AI Agent (Workspace Skeleton)

This repository is the scaffold for the Swagger AI Agent described in `prompts/swagger-ai-agent-arch.prompt`. Phase 1 sets up the Node.js + TypeScript API-first skeleton with Express, linting, env config, and placeholder tests.

## Structure (Phase 1)
- `src/` – app/server/bootstrap, routing, middleware, config utilities
- `tests/` – placeholder API tests
- `docs/` – phase notes and usage
- `prompts/` – architecture prompt reference
- `scripts/` – future automation hooks
- `config/` – reserved for environment-specific configs

## Getting Started (after installing deps)
```bash
npm install
npm run dev    # start ts-node + nodemon
npm run build  # compile to dist/
npm start      # run compiled server
```

## Roadmap
See `docs/phase-1.md` for next steps and planned phases.
