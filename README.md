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

Windows launches the whole stack at every logon through the **HKCU Run key `Studio4070tiStartStack`** (45 s delay), which runs `scripts\start-studio-stack.ps1`: LM Studio dev server (`:1234`, warms `qwen2.5-coder-7b-instruct`), the rea API (`:7310`), and `dsh web` (`:3080`) — the browser opens on the DSH chat and restores the last session (this chat). The script is idempotent; logs land in `logs\start-studio-stack.log`.

For a Task Scheduler task instead (needs one elevated shell):

```powershell
schtasks /Create /TN "Studio4070ti-StartStack" /SC ONLOGON /DELAY 0000:45 /F /TR "powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File \"C:\STUDIO-4070TI\rea-remake-cli-api-ANYTHING-repos-mcps\scripts\start-studio-stack.ps1\""
```

## License

MIT
