# Rea remake

Host plugin for the rea-remake stack. Adds three tools to every session:

- **`rea_analyze`** — POST `/analyze` on the local rea API with a `target` path; returns the full structured report (type, strings, entropy, secrets, PE/ELF headers).
- **`rea_api_health`** — GET `/health` on the rea API.
- **`rea_stack_status`** — checks the rea API, the LM Studio dev server (models at 127.0.0.1:1234), and the currently loaded model.

## Configuration

`config.apiUrl` (default `http://127.0.0.1:7310`) and `config.lmStudioUrl` (default `http://127.0.0.1:1234`) live in the profile's `cordis.patch.yml`.

## Requirements and limits

- The rea API dev server must be running (`scripts/start-studio-stack.ps1` starts it at logon); tool calls fail fast with the API error otherwise.
- Analysis is read-only: the engine never executes targets. Secret findings are masked evidence, not confirmed credentials.
- LM Studio status checks time out after 8 s and report `up: false` instead of failing.
