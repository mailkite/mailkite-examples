class SendsController < ApplicationController
  def create
    mk = Mailkite::Client.new(ENV["MAILKITE_API_KEY"])
    res = mk.send(
      "from" => "hello@myapp.ai",
      "to" => "ada@example.com",
      "subject" => "Your invoice #1042",
      "html" => "<p>Thanks! Receipt attached.</p>"
    )
    render json: res
  end
end
