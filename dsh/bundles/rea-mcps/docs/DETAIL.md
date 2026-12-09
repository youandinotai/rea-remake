# Rea MCPs

Configuration-only bundle that wires the rea-remake MCP servers into this profile.

## What it connects

- **`rea` (stdio)** — `node repos/rea-remake-mcps/servers/rea-mcp/index.js`.
  Tools: `mcp__rea__rea_analyze`, `mcp__rea__rea_strings`, `mcp__rea__rea_secrets`, `mcp__rea__rea_entropy`, `mcp__rea__rea_detect`, `mcp__rea__rea_list_models`.
- **`rea-api` (streamable HTTP)** — `http://127.0.0.1:7310/mcp`.
  Same tool family under `mcp__rea_api__*`; available whenever the rea API dev server is running.

Both rows use `failOnStartupError: false`, so a missing dev server or a missing `node_modules` never blocks the harness from booting; the MCP client retries.

## Requirements

- `repos/rea-remake-mcps` must have `node_modules` installed (`scripts/install-all.ps1`).
- The rea API must be running for the HTTP tools (start it with `scripts/start-studio-stack.ps1`).

See the `rea-mcps` skill for calling guidance.
