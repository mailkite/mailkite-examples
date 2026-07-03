npm i -g @mailkite/cli && mailkite login

mailkite send --from hello@myapp.ai --to ada@example.com \
  --subject "Your invoice #1042" --html "<p>Thanks! Receipt attached.</p>"

mailkite messages tail   # watch inbound arrive
