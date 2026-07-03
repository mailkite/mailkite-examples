import os

EMAIL_HOST = "smtp.mailkite.dev"
EMAIL_PORT = 587                     # STARTTLS · 465 for implicit TLS
EMAIL_USE_TLS = True
EMAIL_HOST_USER = "mailkite"         # any username works
EMAIL_HOST_PASSWORD = os.environ["MAILKITE_API_KEY"]  # your mk_live_… key
DEFAULT_FROM_EMAIL = "hello@myapp.ai"  # an address on a verified domain

# Anywhere in your app:
# from django.core.mail import send_mail
# send_mail("Your invoice #1042", "Thanks! Receipt attached.",
#           "hello@myapp.ai", ["ada@example.com"])
