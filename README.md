# rea-remake — cli · api · ANYTHING · repos · mcps

Umbrella workspace for the **rea-remake** stack on STUDIO-4070TI: a from-scratch remake of the Reverse-Engineer-Anything idea, split into small GitHub repos, wired into this DeepSeek Harness chat as skills, MCPs, and a plugin, with the LM Studio dev server as the local model backend — all auto-started at Windows logon.

## Layout

```
repos/
  rea-remake-anything/   core engine (zero-dep Node): detect, strings, entropy, secrets, PE/ELF
  rea-remake-cli/        `rea` CLI over the engine (JSON-first, batch scans)
  rea-remake-api/        dev server :7310 — REST, OpenAI-compatible LM Studio proxy, /mcp
  rea-remake-mcps/       MCP servers (stdio `rea-mcp`; HTTP twin via the API /mcp)
dsh/
  bundles/rea-mcps/      DSH config-only bundle → mcp__rea__* (stdio) + mcp__rea_api__* (HTTP)
  bundles/rea-remake/    DSH host plugin → rea_analyze / rea_api_health / rea_stack_status tools
scripts/
  install-all.ps1        npm install in every repo
  start-studio-stack.ps1 idempotent startup: LM Studio :1234 → rea API :7310 → DSH web :3080
.agents/skills/          junctions to the skills in the repos (auto-discovered by DSH)
logs/                    startup logs
```

## GitHub repos (owner: youandinotai)

| Repo | Purpose |
| --- | --- |
| [rea-remake-anything](https://github.com/youandinotai/rea-remake-anything) | Engine |
| [rea-remake-cli](https://github.com/youandinotai/rea-remake-cli) | CLI |
| [rea-remake-api](https://github.com/youandinotai/rea-remake-api) | API dev server |
| [rea-remake-mcps](https://github.com/youandinotai/rea-remake-mcps) | MCP servers |
| [rea-remake](https://github.com/youandinotai/rea-remake) | This umbrella (scripts + DSH bundles) |

## Quick start

```powershell
.\scripts\install-all.ps1     # npm install everywhere
.\scripts\start-studio-stack.ps1
```

Ports: LM Studio `1234` · rea API `7310` · DSH chat `3080`.

## Autostart

Windows Task Scheduler task **`Studio4070ti-StartStack`** (logon, 45 s delay) runs `scripts\start-studio-stack.ps1`, which starts LM Studio dev server, the rea API, and `dsh web` — the browser opens on the DSH chat at <http://127.0.0.1:3080> and restores the last session (this chat).

## License

MIT
