# Connect Cursor to MailKite

## MCP remote

Sign in over OAuth in the browser on first connect — no key to paste.

Goes in `.cursor/mcp.json` — see [`remote/.cursor/mcp.json`](./remote/.cursor/mcp.json):

```
{
  "mcpServers": {
    "mailkite": {
      "type": "http",
      "url": "https://mcp.mailkite.dev/mcp"
    }
  }
}
```

## MCP local

Goes in `.cursor/mcp.json` — see [`local/.cursor/mcp.json`](./local/.cursor/mcp.json):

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
