# Send an email with Supabase Edge (Serverless)

Send a message through MailKite's `/v1/send` from Supabase Edge. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
npm install mailkite
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`supabase/functions/send/index.ts`](./supabase/functions/send/index.ts). Docs: https://mailkite.dev/docs/sending
