wget -qO- https://api.mailkite.dev/v1/send \
  --header "Authorization: Bearer $MAILKITE_API_KEY" \
  --header "Content-Type: application/json" \
  --post-data '{
    "from": "hello@myapp.ai",
    "to": "ada@example.com",
    "subject": "Your invoice #1042",
    "html": "<p>Thanks! Receipt attached.</p>"
  }'
