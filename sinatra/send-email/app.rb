require "sinatra"
require "mailkite"

mk = Mailkite::Client.new(ENV["MAILKITE_API_KEY"])

post "/send" do
  res = mk.send(
    "from" => "hello@myapp.ai",
    "to" => "ada@example.com",
    "subject" => "Your invoice #1042",
    "html" => "<p>Thanks! Receipt attached.</p>"
  )
  content_type :json
  res.to_json
end
