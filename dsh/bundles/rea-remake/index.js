// @local/rea-remake — Host plugin: tools that drive the local rea-remake API
// and report the STUDIO-4070TI stack status (rea API + LM Studio dev server).
// Dependency-free: registers raw ToolDefinitions so the linked bundle never
// needs to resolve packages from the DSH installation.

export const name = "rea-remake";
export const inject = ["tools", "systemPrompt"];

const OBJECT_SCHEMA = { type: "object", additionalProperties: true };

export function apply(ctx, config = {}) {
  // Always-on session charter: stack map + the mandatory remake doctrine.
  ctx.systemPrompt.section({
    name: "studio-4070ti-charter",
    order: 800,
    text:
      "STUDIO-4070TI charter (always in force): LM Studio dev server :1234, rea API :7310, this chat :3080; " +
      "startup via scripts\\start-studio-stack.ps1 at logon. All youandinotai repos are public; history is never " +
      "rewritten; credentials are never committed; the mission account is never named in public code. " +
      "Rea/remake doctrine — MANDATORY for any rea or remake work: pass the make-it-yours test board at 100%, " +
      "change EVERY image's colors 100% from the original, always change the header and footer, and add at least " +
      "5 new features beyond the original. Respect the original platforms — same tools, our own expression, " +
      "never a clone. Superseded builds are archived, never deleted. See the studio-4070ti skill for the full charter.",
  });
  const apiUrl = String(config.apiUrl ?? "http://127.0.0.1:7310").replace(/\/+$/, "");
  const lmUrl = String(config.lmStudioUrl ?? "http://127.0.0.1:1234").replace(/\/+$/, "");

  async function callApi(path, body, timeoutMs = 120000) {
    const response = await fetch(`${apiUrl}${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? undefined : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const json = await response.json().catch(() => null);
    if (!response.ok) {
      const message = json?.error?.message ?? JSON.stringify(json) ?? `status ${response.status}`;
      throw new Error(`rea api ${response.status}: ${message}`);
    }
    return json;
  }

  function summarizeReport(report) {
    const sev = report?.secrets?.bySeverity ?? {};
    return `rea_analyze: ${report?.detected?.label ?? "unknown"} (${report?.size ?? "?"} bytes), ` +
      `strings ${report?.strings?.total ?? 0}, entropy ${report?.entropy?.whole?.toFixed?.(2) ?? report?.entropy?.whole ?? "?"}, ` +
      `secrets ${report?.secrets?.totalFindings ?? 0} ` +
      `(critical ${sev.critical ?? 0}, high ${sev.high ?? 0}, medium ${sev.medium ?? 0}, info ${sev.info ?? 0}).`;
  }

  ctx.tools.register({
    name: "rea_analyze",
    description:
      "Analyze one file with the rea-remake engine through the local rea API (127.0.0.1:7310): " +
      "file type detection, string extraction, entropy profile, secret/credential scan, and PE/ELF headers. " +
      "Returns the full structured JSON report. Prefer this over the MCP twin when the API dev server is running.",
    parameters: {
      type: "object",
      properties: {
        target: { type: "string", description: "Absolute path of the file to analyze." },
        maxFindings: { type: "integer", description: "Maximum secret findings to return (default 300)." },
      },
      required: ["target"],
    },
    output: {
      schema: OBJECT_SCHEMA,
      render: (_args, value) => [{ type: "text", text: summarizeReport(value) }],
    },
    async execute(args) {
      if (typeof args?.target !== "string" || args.target.length === 0) {
        throw new Error("rea_analyze requires a non-empty string `target` path");
      }
      const body = { target: args.target };
      if (Number.isInteger(args.maxFindings)) body.maxFindings = args.maxFindings;
      return await callApi("/analyze", body);
    },
  });

  ctx.tools.register({
    name: "rea_api_health",
    description: "Check the local rea API dev server health endpoint (127.0.0.1:7310). Returns ok, version, and uptime.",
    parameters: { type: "object", properties: {} },
    output: { schema: OBJECT_SCHEMA, render: (_args, value) => [{ type: "text", text: `rea api: ${value?.ok ? "ok" : "unhealthy"} (${JSON.stringify(value)})` }] },
    async execute() {
      return await callApi("/health", undefined, 10000);
    },
  });

  ctx.tools.register({
    name: "rea_stack_status",
    description:
      "Report the STUDIO-4070TI stack status: rea API health, LM Studio dev server models (127.0.0.1:1234), " +
      "and which chat model is currently loaded.",
    parameters: { type: "object", properties: {} },
    output: { schema: OBJECT_SCHEMA, render: (_args, value) => [{ type: "text", text: JSON.stringify(value, null, 2) }] },
    async execute() {
      const status = { reaApi: { up: false }, lmStudio: { up: false, models: [] }, ollama: { up: false, models: [] } };
      try {
        const health = await fetch(`${apiUrl}/health`, { signal: AbortSignal.timeout(8000) }).then((r) => r.json());
        status.reaApi = { up: health?.ok === true, version: health?.version, uptimeSec: health?.uptimeSec };
      } catch (error) {
        status.reaApi.reason = String(error?.message ?? error);
      }
      try {
        const models = await fetch(`${lmUrl}/v1/models`, { signal: AbortSignal.timeout(8000) }).then((r) => r.json());
        status.lmStudio.up = true;
        status.lmStudio.models = models?.data ?? [];
      } catch (error) {
        status.lmStudio.reason = String(error?.message ?? error);
      }
      try {
        const tags = await fetch("http://127.0.0.1:11434/api/tags", { signal: AbortSignal.timeout(8000) }).then((r) => r.json());
        status.ollama.up = true;
        status.ollama.models = tags?.models ?? [];
      } catch (error) {
        status.ollama.reason = String(error?.message ?? error);
      }
      try {
        const loaded = await fetch(`${lmUrl}/api/v0/ps`, { signal: AbortSignal.timeout(8000) }).then((r) => r.json());
        status.lmStudio.loaded = loaded;
      } catch {
        // loaded-model list is optional
      }
      return status;
    },
  });
}
