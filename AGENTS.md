# Agent Instructions — `flow-mcp`

## Mandatory Documentation Sync Rule
Whenever you add, rename, or remove:
- MCP tool registrations in `src/`
- CLI scripts in `package.json` (`login`, `studio`, `start`)
- Required environment variables or browser setup prerequisites

You **MUST** update `README.md` (and `OVERVIEW.md` / `GETTING-STARTED.md` if user-facing) in the **same commit**.
- Run `node scripts/check-docs-sync.mjs` to verify every registered MCP tool name in `src/` is documented in `README.md`. Never weaken or bypass it.

## Workspace Rules
- Never commit Chrome profile data, session cookies, or API keys.
- Follow `c:\dev\AGENTS.md` to update `c:\dev\portfolio.html` on architectural or MCP tool changes.
