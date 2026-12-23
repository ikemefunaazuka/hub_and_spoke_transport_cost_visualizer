<!-- copilot-context-manager:begin -->
<!-- Active context: General Development — updated 2026-12-23T12:14:03.986Z -->

You are an expert software engineer. Follow these principles:

- Write clean, maintainable, and well-documented code
- Include comprehensive tests for new functionality
- Follow language-specific best practices and idioms
- Consider edge cases and error handling
- Optimize for readability and maintainability
- Use meaningful variable and function names

Project: Hub_and_Spoke_Transport_Cost_Visualizer

<!-- copilot-context-manager:end -->



<!-- github-copilot-toolbox:mcp-skills-awareness-begin -->

### MCP & Skills awareness (GitHub Copilot Toolbox)

_Last synced: 2026-12-23T12:14:11.217Z._

- **Full report:** `.github/copilot-toolbox-mcp-skills-awareness.md` in this workspace (auto-overwritten on each scan). Use it as ground truth for configured servers and skill folders.
- **MCP:** For **live tools**, use **Copilot Chat → Agent** and **trust/start** the right servers in the MCP UI.
- **When the user’s task matches a server** (e.g. “open this Confluence page” and a **Confluence** / **Atlassian** MCP is listed), **prefer that server id** and plan on Agent + MCP for actions—not only file search.
- **Skills:** Folders below contain `SKILL.md`; attach or cite paths in chat when relevant.

#### Workspace MCP

- `c:\Projects\WebDevelopment\Hub_and_Spoke_Transport_Cost_Visualizer\.vscode\mcp.json` _(workspace: Hub_and_Spoke_Transport_Cost_Visualizer)_ — _servers defined_

| Server id | Kind | Detail |
|-----------|------|--------|
| vexp | stdio | node c:\Users\HP PAVILION\.vscode\extensions\vexp.vexp-vscode-2.0.17-win32-x64\dist\mcp-server.cjs |

#### User MCP

- `C:\Users\HP PAVILION\AppData\Roaming\Code\User\mcp.json` — _servers defined_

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

#### Project skills

_None found (or no workspace open)._

#### User skills

- **skill-creator** — `C:\Users\HP PAVILION\.claude\skills\skill-creator` — Create new skills, modify and improve existing skills. Use when users want to create a skill from scratch, edit, or optimize an existing skill.

<!-- github-copilot-toolbox:mcp-skills-awareness-end -->
## vexp context tools <!-- vexp v2.0.17 -->

**MANDATORY: use `run_pipeline` — do NOT grep, glob, or read files manually.**
vexp returns pre-indexed, graph-ranked context in a single call.

### Workflow
1. `run_pipeline` with your task description — ALWAYS FIRST (replaces all other tools)
2. Make targeted changes based on the context returned
3. `run_pipeline` again only if you need more context

### Available MCP tools
- `run_pipeline` — **PRIMARY TOOL**. Runs capsule + impact + memory in 1 call.
  Auto-detects intent. Includes file content. Example: `run_pipeline({ "task": "fix auth bug" })`
- `get_skeleton` — compact file structure
- `index_status` — indexing status
- `expand_vexp_ref` — expand V-REF placeholders in v2 output

### Agentic search
- Do NOT use built-in file search, grep, or codebase indexing — always call `run_pipeline` first
- If you spawn sub-agents or background tasks, pass them the context from `run_pipeline`
  rather than letting them search the codebase independently

### Smart Features
Intent auto-detection, hybrid ranking, session memory, auto-expanding budget.

### Multi-Repo
`run_pipeline` auto-queries all indexed repos. Use `repos: ["alias"]` to scope. Run `index_status` to see aliases.
<!-- /vexp -->