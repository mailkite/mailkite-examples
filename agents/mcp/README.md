# Connect Any MCP to MailKite

## MCP remote

Any client that speaks Streamable HTTP — Cline, Roo, Zed, … Sign in over OAuth in the browser on first connect — no key to paste.

Goes in `mcp.json` — see [`remote/mcp.json`](./remote/mcp.json):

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

Goes in `mcp.json` — see [`local/mcp.json`](./local/mcp.json):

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

## Headless

No browser (CI, servers)? Add a headers object with your key.

Goes in `mcp.json` — see [`headless/mcp.json`](./headless/mcp.json):

```
{
  "mcpServers": {
    "mailkite": {
      "type": "http",
      "url": "https://mcp.mailkite.dev/mcp",
      "headers": { "Authorization": "Bearer mk_live_3a9f…" }
    }
  }
}
```

Full guide: https://mailkite.dev/docs/ai-agents
