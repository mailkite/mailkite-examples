# Send an email with Symfony (PHP)

Send a message through MailKite's `/v1/send` from Symfony. Sending needs a [verified domain](https://mailkite.dev/docs/domains).

```sh
composer require mailkite/mailkite
```

Set your API key (dashboard → Settings → API key — or mint a domain-scoped key per agent/tenant):

```sh
export MAILKITE_API_KEY=mk_live_…
```

The sample lives in [`src/Controller/SendController.php`](./src/Controller/SendController.php). Docs: https://mailkite.dev/docs/sending
