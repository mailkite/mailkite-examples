# Send an email with Python

Send a message through MailKite's `/v1/send` from Python. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
pip install mailkite-dev
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`send.py`](./send.py). Docs: https://mailkite.dev/docs/sending
