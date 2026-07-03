# Send an email with Remix (Node.js)

Send a message through MailKite's `/v1/send` from Remix. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
npm install mailkite
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`app/routes/send.tsx`](./app/routes/send.tsx). Docs: https://mailkite.dev/docs/sending
