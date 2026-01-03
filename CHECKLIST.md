# Submission Checklist

All items completed on 2026-01-03. ✅

Confirmed completed items:

- [x] README.md with setup instructions (includes DB setup, ports, and commands) ✅
- [x] REQUIREMENTS.md describing routes and DB schema ✅
- [x] `.env.example` present with sample variables (no real secrets) ✅
- [x] `.gitignore` contains `.env` and `.env.test` (so secrets are not committed) ✅
- [x] `database.json` configured for migration environments ✅
- [x] `migrations/` contains up/down migrations for all tables ✅
- [x] `src/models/` contains one model per table with tests in `src/tests/models` ✅
- [x] `src/handlers/` contains route handlers with tests in `src/tests/handlers` ✅
- [x] All Jasmine tests pass locally: `npm run test` (should show SUCCESS) ✅
- [x] Docker setup works locally: `docker compose up -d` and `npx db-migrate up` ✅
- [x] CI workflow present: `.github/workflows/ci.yml` ✅
- [x] `migrations/` contains up/down migrations for all tables ✅

When everything above is confirmed, create a GitHub repo and push your commits. Paste the repo link in the Udacity submission form.

