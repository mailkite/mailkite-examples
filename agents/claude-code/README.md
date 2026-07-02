# Connect Claude Code to MailKite

## Plugin

Then /mcp → mailkite signs you in. You also get the /mailkite:* commands and the setup skill.

```
/plugin marketplace add mailkite/claude-code
/plugin install mailkite@mailkite
```

## MCP remote

Prefer the bare CLI? One command registers the hosted server; /mcp → mailkite signs you in over OAuth.

```
claude mcp add --transport http mailkite https://mcp.mailkite.dev/mcp
```

## MCP local

Static key, offline use, or a custom base URL — runs @mailkite/mcp over stdio.

```
claude mcp add mailkite \
  -e MAILKITE_API_KEY=mk_live_3a9f… \
  -- npx -y @mailkite/mcp
```

## Headless

No browser (CI, servers)? Skip OAuth and pass your key as a Bearer header.

```
claude mcp add --transport http mailkite https://mcp.mailkite.dev/mcp \
  --header "Authorization: Bearer mk_live_3a9f…"
```

Full guide: https://mailkite.dev/docs/ai-agents
