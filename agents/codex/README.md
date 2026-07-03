# Connect Codex to MailKite

## MCP local

Codex CLI keeps MCP servers in TOML.

Goes in `~/.codex/config.toml` — see [`local/.codex/config.toml`](./local/.codex/config.toml):

```
[mcp_servers.mailkite]
command = "npx"
args = ["-y", "@mailkite/mcp"]
env = { MAILKITE_API_KEY = "mk_live_3a9f…" }
```

Full guide: https://mailkite.dev/docs/ai-agents
