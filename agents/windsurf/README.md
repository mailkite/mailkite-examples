# Connect Windsurf to MailKite

## MCP remote

Windsurf uses a serverUrl field. Sign in over OAuth in the browser on first connect — no key to paste.

Goes in `~/.codeium/windsurf/mcp_config.json` — see [`remote/.codeium/windsurf/mcp_config.json`](./remote/.codeium/windsurf/mcp_config.json):

```
{
  "mcpServers": {
    "mailkite": {
      "serverUrl": "https://mcp.mailkite.dev/mcp"
    }
  }
}
```

## MCP local

Goes in `~/.codeium/windsurf/mcp_config.json` — see [`local/.codeium/windsurf/mcp_config.json`](./local/.codeium/windsurf/mcp_config.json):

```
{
  "mcpServers": {
    "mailkite": {
      "command": "npx",
      "args": ["-y", "@mailkite/mcp"],
      "env": { "MAILKITE_API_KEY": "mk_live_3a9f…" }
    }
  }
}
```

Full guide: https://mailkite.dev/docs/ai-agents
