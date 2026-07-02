# Send an email with Rails (Ruby)

Send a message through MailKite's `/v1/send` from Rails. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
gem install mailkite
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`app/controllers/sends_controller.rb`](./app/controllers/sends_controller.rb). Docs: https://mailkite.dev/docs/sending
