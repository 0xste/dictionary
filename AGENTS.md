# Agent instructions

Zuplo API (TypeScript). A merge to `main` deploys to production.
These defaults apply unless the owner says otherwise.

- Routes are in `config/routes.oas.json`, handlers in `modules/handlers/`, static data in `modules/data/`.
- Sanctions data is safety-relevant: never let a lookup miss silently, and say where new data came from.
- Don't hand-edit entries in `modules/data/` without a source.
- No new dependency without a reason. No secrets in the repo: use `env.example` for names only.
- `pre-commit install` once. CI runs `pre-commit run --all-files`, `npm run typecheck` and `npm run test:unit`.
- A bug fix starts with a test that fails.
- Branch and open a PR, with semantic commits (`feat:`, `fix:`, `chore:`).
