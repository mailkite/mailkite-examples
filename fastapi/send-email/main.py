import os
from fastapi import FastAPI
from mailkite import MailKite

app = FastAPI()
mk = MailKite(os.environ["MAILKITE_API_KEY"])

@app.post("/send")
def send():
    return mk.send({
        "from": "hello@myapp.ai",
        "to": "ada@example.com",
        "subject": "Your invoice #1042",
        "html": "<p>Thanks! Receipt attached.</p>",
    })
