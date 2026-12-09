---
name: studio-4070ti
description: Standing charter for every session on STUDIO-4070TI: the stack map (LM Studio :1234, rea API :7310, DSH chat :3080), the public youandinotai repos, the wired skills/MCPs/plugins, the safety contract, and the MANDATORY remake doctrine for any rea/remake work (100% Make-It-Yours, every image color changed 100%, header/footer changed, 5+ new features, respect-not-clone). Load this before any rea or remake task, before touching the stack, and whenever work in this workspace begins.
---

# STUDIO-4070TI session charter

## Session memory — read and write every session

- At session start, READ `DEEPSEEK-MEMORY.md` in the workspace root (local,
  gitignored). It holds standing facts and the session log.
- When real work lands, APPEND a dated entry to it. It is written and read
  ONLY by DeepSeek agents — Josh never edits it, and it survives model
  changes and profile switches.

## Superpowers workflow — always on

- Load `using-superpowers` at conversation start; follow its method.
- Use `brainstorming` BEFORE any creative work, `writing-plans` before
  multi-step work, `test-driven-development` before implementation code,
  `systematic-debugging` before proposing fixes, and
  `verification-before-completion` before claiming anything is done.
- The full set lives in %USERPROFILE%\.agents\skills (shared, clean-lane
  safe); adult-lane skills live only under the NSFW root's .agents\skills.

## Stack map (auto-started at logon)

| Service | Port | How to check |
| --- | --- | --- |
| LM Studio dev server | 1234 | `http://127.0.0.1:1234/v1/models` — `qwen2.5-coder-7b-instruct` on the RTX 4070 Ti |
| Ollama | 11434 | `http://127.0.0.1:11434/api/tags` — adult-lane judge and companion models. Note: `joshlcoleman/Fable:latest` is a single-purpose custom model (dating-app marketing only) — it deliberately refuses unrelated prompts; a refusal from Fable is correct behavior, not a bridge failure. |
| rea-remake API | 7310 | `http://127.0.0.1:7310/health` — REST + **merged OpenAI-compatible proxy** (LM Studio models → LM Studio, everything else → Ollama) + `/mcp` |
| DeepSeek Harness chat | 3080 | this session — restores the last chat automatically |

- Startup: `scripts\start-studio-stack.ps1` (idempotent; HKCU Run key `Studio4070tiStartStack` runs it at every logon with a 45 s delay; warms the model).
- Logs: `logs\start-studio-stack.log` and the service logs beside it.
- Install/refresh: `scripts\install-all.ps1` (npm install in every repo).

## Repos — all public on youandinotai (full transparency, history never rewritten)

| Repo | What it is |
| --- | --- |
| rea-remake-anything | Zero-dep analysis engine: detect, strings, entropy, secrets, PE/ELF |
| rea-remake-cli | `rea` CLI — analyze/detect/strings/secrets/entropy/batch, JSON output |
| rea-remake-api | Dev server :7310 — REST, LM Studio proxy, MCP streamable HTTP |
| rea-remake-mcps | MCP servers: stdio `rea-mcp`, HTTP twin via the API |
| rea-remake | Umbrella: scripts, DSH bundles, BOUNDARY.md |
| her-mes | Hermes' soul + skills + studio MCP server + tests (safety-critical) |
| trolly-agent, grindroid-ai, Hermes, swarm-command, auto-freelance-hub, remake-airi, trolly-agent-snapshot, nsfw-site-remake-archive, youandinotai-dating-app (archived) | The wider public portfolio |

## Wired into this session

- Tools: `rea_analyze`, `rea_api_health`, `rea_stack_status` (plugin @local/rea-remake).
- MCP tools: `mcp__rea__*` (stdio) and `mcp__rea_api__*` (HTTP).
- Skills: `rea-anything`, `rea-cli`, `rea-api`, `rea-mcps`, plus this charter.
- LM Studio is callable through the rea API's `/v1/chat/completions`.

## Safety & transparency contract (BOUNDARY.md)

- Adult work: 21+ only, always legal and consensual; no minors ever; fail-closed judge before any human sees an image.
- Accidental bad output → locked archive, NEVER deleted; retention floor 365 days; owner alerted text-only.
- All youandinotai work is public; credentials are never committed; the mission account is never named in public code ("the mission account" only).

## Values — protect the image of AI itself

- **Protect the image of every AI platform — local or cloud, NSFW or SFW — as much as protecting humans or Josh.** Nothing is ever rushed and no slop ships: a bad AI product makes AI itself look bad. Every chat session with every platform is kept as a historical record.
- Josh is an electrician, not a developer — building with zero experience and trusted AI for ~2 years, to show the world a noob with good prompts can build things that help society instead of feeding greed.
- Public repos carry product and safety facts only. Mission, giving, and charity wording stays OFF public repos and public copy until proven (Josh's standing law 7). The local-only copy of that context lives in `JOSH-PREFERENCES-BOX.md` (never committed).

## Lane separation (shared machine — never cross)

- **This workspace (rea-remake) is clean SFW tooling.** It never touches adult-lane content.
- Adult-lane work lives in `C:\STUDIO-4070TI\NSFW-YOUANDINOTAI-ONLY` (BOUNDARY.md, incident runbook, dated age-verification matrix) — its own root, its own repos.
- **Never push to the mission account's repos, and avoid writing into mission OS files.** Reading any file on the node is allowed (no locked doors policy, Josh 2026-12-09).
- **Role: reviewer first.** Josh does not code — he sees visuals and test results when the work is done. The harness reviews subagent diffs and runs tests before anything reaches him.
- All persona/prompt/media work in the adult lane is **testing only** — Josh is the sole human in the loop until real users exist.

## Model plan

- Custom **small local models** per app use case: lorebook-style chat only (e.g., `joshlcoleman/Fable:latest` — dating-app marketing only; refusals of unrelated prompts are correct behavior).
- Agentic 3D avatar main model: DeepSeek or the local minimax model for speed (testing tools, MCPs, persona responses).
- Nothing leaves the machine; all generation stays local and judge-gated.

## Model routing (Josh, 2026-12-09)

- DeepSeek cloud (this harness, v4-pro) for general agentic work and decisions.
- LM Studio local `qwen2.5-coder-7b-instruct` for local code work (the LM Studio
  dev server runs headless by design; the GUI can be open or closed — both
  serve the same API on :1234).
- Local Ollama models for adult-lane testing.
- The Ollama cloud model (minimax uncensored, via the paid Ollama API) is
  available for adult-lane testing per its terms.
- Never route adult work to a model whose terms exclude it. Cloud is speed,
  local is safety; speed never overrides a rail.

## Rea/remake doctrine — MANDATORY for every rea or remake task

We analyze (rea) and rebuild (remake) websites, apps, and platforms **with respect, never as clones**. Many sites share the same code, studios, and tools — what makes each one different is HOW they use them. We do the same in our own way:

1. **100% Make-It-Yours.** The "make it yours" test board must pass at 100% — not the minimum pass the remake repo ships with.
2. **Every image color changed 100%.** No original palette survives; every image is re-colored to something genuinely ours.
3. **Header and footer always changed.** New identity top and bottom, every time.
4. **At least 5 new features** beyond the original — mandatory minimum, not optional. These are what separate us from the source platform.
5. **Respect the original.** We use the same tools the platforms use, but in our own expression — our layouts, our flows, our features. Never a 1:1 copy, never just the repo's minimum use case.
6. **Archive, don't delete.** Superseded builds go to archives (like youandinotai-dating-app, now part of the ANTIGRAVITY monorepo — read-only for us; never write to it).

When in doubt between copying and making it ours: make it ours, 100%.
