config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  address:              "smtp.mailkite.dev",
  port:                 587,                     # STARTTLS · 465 for implicit TLS
  user_name:            "mailkite",              # any username works
  password:             ENV["MAILKITE_API_KEY"], # your mk_live_… key
  enable_starttls_auto: true,
}
# Action Mailer now sends from any address on a verified domain.
