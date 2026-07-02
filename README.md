# MailKite examples

Runnable examples for [MailKite](https://mailkite.dev) — receive email with a
webhook, send with one API — across every stack we ship an SDK or protocol for.

Each folder is a minimal, self-contained example. Set `MAILKITE_API_KEY`
([get your API key](https://app.mailkite.dev)), install the folder's
dependencies, and run. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

## Send an email

- [`node/send-email`](./node/send-email) — Node.js
- [`nextjs/send-email`](./nextjs/send-email) — Node.js · Next.js
- [`remix/send-email`](./remix/send-email) — Node.js · Remix
- [`nuxt/send-email`](./nuxt/send-email) — Node.js · Nuxt
- [`express/send-email`](./express/send-email) — Node.js · Express
- [`hono/send-email`](./hono/send-email) — Node.js · Hono
- [`astro/send-email`](./astro/send-email) — Node.js · Astro
- [`bun/send-email`](./bun/send-email) — Node.js · Bun
- [`cloudflare-workers/send-email`](./cloudflare-workers/send-email) — Serverless · Cloudflare Workers
- [`vercel-functions/send-email`](./vercel-functions/send-email) — Serverless · Vercel Functions
- [`aws-lambda/send-email`](./aws-lambda/send-email) — Serverless · AWS Lambda
- [`supabase-edge-functions/send-email`](./supabase-edge-functions/send-email) — Serverless · Supabase Edge
- [`deno-deploy/send-email`](./deno-deploy/send-email) — Serverless · Deno Deploy
- [`python/send-email`](./python/send-email) — Python
- [`django/send-email`](./django/send-email) — Python · Django
- [`flask/send-email`](./flask/send-email) — Python · Flask
- [`fastapi/send-email`](./fastapi/send-email) — Python · FastAPI
- [`php/send-email`](./php/send-email) — PHP
- [`laravel/send-email`](./laravel/send-email) — PHP · Laravel
- [`symfony/send-email`](./symfony/send-email) — PHP · Symfony
- [`ruby/send-email`](./ruby/send-email) — Ruby
- [`rails/send-email`](./rails/send-email) — Ruby · Rails
- [`sinatra/send-email`](./sinatra/send-email) — Ruby · Sinatra
- [`go/send-email`](./go/send-email) — Go
- [`java/send-email`](./java/send-email) — Java
- [`spring-boot/send-email`](./spring-boot/send-email) — Java · Spring Boot
- [`cli/send-email`](./cli/send-email) — CLI
- [`rest/curl/send-email`](./rest/curl/send-email) — REST · cURL
- [`rest/wget/send-email`](./rest/wget/send-email) — REST · wget
- [`rest/node-fetch/send-email`](./rest/node-fetch/send-email) — REST · Node.js
- [`rest/python-requests/send-email`](./rest/python-requests/send-email) — REST · Python
- [`smtp/any-app/send-email`](./smtp/any-app/send-email) — SMTP · Any app
- [`smtp/nodemailer/send-email`](./smtp/nodemailer/send-email) — SMTP · Nodemailer
- [`smtp/django/send-email`](./smtp/django/send-email) — SMTP · Django
- [`smtp/laravel/send-email`](./smtp/laravel/send-email) — SMTP · Laravel
- [`smtp/rails/send-email`](./smtp/rails/send-email) — SMTP · Rails

## Receive email as a webhook

- [`node/receive-webhook`](./node/receive-webhook) — Express
- [`python/receive-webhook`](./python/receive-webhook) — Flask
- [`php/receive-webhook`](./php/receive-webhook) — plain PHP
- [`java/receive-webhook`](./java/receive-webhook) — Spring Boot
- [`go/receive-webhook`](./go/receive-webhook) — net/http
- [`ruby/receive-webhook`](./ruby/receive-webhook) — Sinatra

## Read the inbox over IMAP

- [`imap/read-inbox`](./imap/read-inbox) — IMAP

## Connect an AI agent

Give your agent its own inbox — over the hosted remote MCP server
(`https://mcp.mailkite.dev/mcp`, OAuth, no key to paste), the local stdio
server, the Claude Code plugin, or the drop-in skill:

- [`agents/claude-code`](./agents/claude-code) — Claude Code
- [`agents/skill`](./agents/skill) — Skill
- [`agents/cursor`](./agents/cursor) — Cursor
- [`agents/claude-desktop`](./agents/claude-desktop) — Claude Desktop
- [`agents/vscode`](./agents/vscode) — VS Code
- [`agents/windsurf`](./agents/windsurf) — Windsurf
- [`agents/gemini`](./agents/gemini) — Gemini
- [`agents/codex`](./agents/codex) — Codex
- [`agents/chat`](./agents/chat) — Chat agent
- [`agents/mcp`](./agents/mcp) — Any MCP

## How this repo stays correct

This repo is generated from the [MailKite monorepo](https://mailkite.dev) — the
same source that renders mailkite.dev and drives the SDKs' JSON-Schema
[conformance suite](https://mailkite.dev/docs/libraries). Every example's request shape is checked
against the canonical API spec before release. Issues and PRs welcome — fixes
land in the monorepo and flow back out here.

## License

MIT
