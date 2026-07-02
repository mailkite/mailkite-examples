# Connect Gemini to MailKite

## MCP remote

Gemini CLI uses httpUrl — same idea for any other client: keep the URL, swap the field name.

Goes in `~/.gemini/settings.json` — see [`remote/.gemini/settings.json`](./remote/.gemini/settings.json):

```
{
  "mcpServers": {
    "mailkite": {
      "httpUrl": "https://mcp.mailkite.dev/mcp"
    }
  }
}
```

## MCP local

Goes in `~/.gemini/settings.json` — see [`local/.gemini/settings.json`](./local/.gemini/settings.json):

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
