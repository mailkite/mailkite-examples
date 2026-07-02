# Read your inbox over IMAP

Point any IMAP library or mail client at your MailKite inbox over IMAPS — with a scoped `mk_imap_…` app-password (dashboard → Settings → IMAP), never your API key.

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`read_inbox.py`](./read_inbox.py). Docs: https://mailkite.dev/docs/imap
