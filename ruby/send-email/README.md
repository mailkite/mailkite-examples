# Send an email with Ruby

Send a message through MailKite's `/v1/send` from Ruby. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
gem install mailkite
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`send.rb`](./send.rb). Docs: https://mailkite.dev/docs/sending
