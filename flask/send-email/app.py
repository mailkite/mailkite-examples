import os
from flask import Flask, jsonify
from mailkite import MailKite

app = Flask(__name__)
mk = MailKite(os.environ["MAILKITE_API_KEY"])

@app.post("/send")
def send():
    res = mk.send({
        "from": "hello@myapp.ai",
        "to": "ada@example.com",
        "subject": "Your invoice #1042",
        "html": "<p>Thanks! Receipt attached.</p>",
    })
    return jsonify(res)
