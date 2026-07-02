# Connect VS Code to MailKite

## MCP local

VS Code & GitHub Copilot use a top-level servers key with an explicit type.

Goes in `.vscode/mcp.json` — see [`local/.vscode/mcp.json`](./local/.vscode/mcp.json):

```
{
  "servers": {
    "mailkite": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@mailkite/mcp"],
      "env": { "MAILKITE_API_KEY": "mk_live_3a9f…" }
    }
  }
}
```

Full guide: https://mailkite.dev/docs/ai-agents
