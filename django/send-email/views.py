import os
from django.http import JsonResponse
from mailkite import MailKite

mk = MailKite(os.environ["MAILKITE_API_KEY"])

def send(request):
    res = mk.send({
        "from": "hello@myapp.ai",
        "to": "ada@example.com",
        "subject": "Your invoice #1042",
        "html": "<p>Thanks! Receipt attached.</p>",
    })
    return JsonResponse(res)
