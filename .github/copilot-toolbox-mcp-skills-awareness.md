# GitHub Copilot Toolbox — MCP & Skills awareness

_Generated: 2026-12-23T12:14:10.689Z_

## How to use this report

- **Saved copy:** This file is **`.github/copilot-toolbox-mcp-skills-awareness.md`** — refreshed whenever the toolbox runs an MCP & Skills scan (including on workspace open when auto-scan is enabled). It is meant for **Copilot workspace context** together with `.github/copilot-instructions.md` (which gets a shorter replaceable summary when auto-merge is on).
- **MCP:** Lists **configured** servers from `mcp.json`. **Live tool use** still requires **Copilot Chat → Agent** with those servers **trusted/started** in the MCP tools UI.
- **Skills:** **On-disk** folders with `SKILL.md`. Copilot does not auto-load them; attach `SKILL.md` or paths in chat when useful.
- **Task routing:** When the user’s request matches a server’s purpose (e.g. Confluence → Confluence/Atlassian MCP), prefer that **server id** from the tables below.

---

## MCP — workspace

Workspace `mcp.json` _(folder: Hub_and_Spoke_Transport_Cost_Visualizer)_

- **c:\Projects\WebDevelopment\Hub_and_Spoke_Transport_Cost_Visualizer\.vscode\mcp.json** — _File exists — servers defined_

| Server id | Kind | Detail |
|-----------|------|--------|
| vexp | stdio | node c:\Users\HP PAVILION\.vscode\extensions\vexp.vexp-vscode-2.0.17-win32-x64\dist\mcp-server.cjs |

## MCP — user profile

- **C:\Users\HP PAVILION\AppData\Roaming\Code\User\mcp.json** — _File exists — servers defined_

| Server id | Kind | Detail |
|-----------|------|--------|
| microsoft/playwright-mcp | stdio | npx @playwright/mcp@latest |
| io.github.upstash/context7 | stdio | npx @upstash/context7-mcp@1.0.31 |
| io.github.github/github-mcp-server | http | https://api.githubcopilot.com/mcp/ |
| oraios/serena | stdio | uvx --from git+https://github.com/oraios/serena serena start-mcp-server serena@latest --context ide-assistant |
| io.github.mongodb-js/mongodb-mcp-server | stdio | npx mongodb-mcp-server@1.8.0 --allowRequestOverrides ${input:allowRequestOverrides} --apiClientId ${input:apiClientId} --apiClientSecret ${input:apiClientSecret} --assistantBaseUrl ${input:assistantBaseUrl} --atlasTemporaryDatabaseUserLifetimeMs ${input:atlasTemporaryDatabaseUserLifetimeMs} --confirmationRequiredTools ${input:confirmationRequiredTools} --connectionString ${input:connectionString} --disabledTools ${input:disabledTools} --dryRun ${input:dryRun} --embeddingsValidation ${input:embeddingsValidation} --exportCleanupIntervalMs ${input:exportCleanupIntervalMs} --exportTimeoutMs ${input:exportTimeoutMs} --exportsPath ${input:exportsPath} --externallyManagedSessions ${input:externallyManagedSessions} --healthCheckHost ${input:healthCheckHost} --healthCheckPort ${input:healthCheckPort} --httpBodyLimit ${input:httpBodyLimit} --httpHeaders ${input:httpHeaders} --httpHost ${input:httpHost} --httpPort ${input:httpPort} --httpResponseType ${input:httpResponseType} --idleTimeoutMs ${input:idleTimeoutMs} --indexCheck ${input:indexCheck} --logPath ${input:logPath} --loggers ${input:loggers} --maxBytesPerQuery ${input:maxBytesPerQuery} --maxDocumentsPerQuery ${input:maxDocumentsPerQuery} --notificationTimeoutMs ${input:notificationTimeoutMs} --previewFeatures ${input:previewFeatures} --readOnly ${input:readOnly} --telemetry ${input:telemetry} --transport ${input:transport} --vectorSearchDimensions ${input:vectorSearchDimensions} --vectorSearchSimilarityFunction ${input:vectorSearchSimilarityFunction} --voyageApiKey ${input:voyageApiKey} |
| io.github.vercel/next-devtools-mcp | stdio | npx next-devtools-mcp@0.3.6 |
| huggingface/hf-mcp-server | http | https://huggingface.co/mcp?login |
| com.postman/postman-mcp-server | http | https://mcp.postman.com/mcp |
| io.github.ScrapeGraphAI/scrapegraph-mcp | stdio | uvx scrapegraph-mcp@1.0.1 |
| io.github.contextstreamio/mcp-server | stdio | npx @contextstream/mcp-server@0.3.63 |
| com.vercel/vercel-mcp | http | https://mcp.vercel.com |

## Skills (local `SKILL.md` folders)

### Project-scoped

_None found (or no workspace open)._

### User-scoped

- **skill-creator** — `C:\Users\HP PAVILION\.claude\skills\skill-creator`
  - Create new skills, modify and improve existing skills. Use when users want to create a skill from scratch, edit, or optimize an existing skill.

---

## Suggested next steps

- **MCP:** Command Palette → `MCP: List Servers` (or this extension’s hub **MCP** tab) → start/trust servers in **Copilot Chat → Agent → tools**.
- **Edit config:** `MCP: Open Workspace Folder MCP Configuration` / `MCP: Open User Configuration`.
- **Refresh this report:** run **Intelligence — scan MCP & Skills awareness** again after changing `mcp.json` or adding skills.

_Report from GitHub Copilot Toolbox extension._
