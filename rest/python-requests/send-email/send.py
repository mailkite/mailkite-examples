# No SDK — one POST with requests.
import os, requests

res = requests.post(
    "https://api.mailkite.dev/v1/send",
    headers={"Authorization": f"Bearer {os.environ['MAILKITE_API_KEY']}"},
    json={
        "from": "hello@myapp.ai",
        "to": "ada@example.com",
        "subject": "Your invoice #1042",
        "html": "<p>Thanks! Receipt attached.</p>",
    },
)

print(res.json())  # { "id": "msg_…", "status": "queued" }
