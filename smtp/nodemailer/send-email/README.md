# Send an email with Nodemailer (SMTP)

Send a message through MailKite's `/v1/send` from Nodemailer. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`send.ts`](./send.ts). Docs: https://mailkite.dev/docs/smtp-relay
