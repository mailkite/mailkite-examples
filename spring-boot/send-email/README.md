# Send an email with Spring Boot (Java)

Send a message through MailKite's `/v1/send` from Spring Boot. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
implementation "dev.mailkite:mailkite"
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`SendController.java`](./SendController.java). Docs: https://mailkite.dev/docs/sending
