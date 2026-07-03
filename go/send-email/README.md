# Send an email with Go

Send a message through MailKite's `/v1/send` from Go. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
go get github.com/mailkite/mailkite-go
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`main.go`](./main.go). Docs: https://mailkite.dev/docs/sending
