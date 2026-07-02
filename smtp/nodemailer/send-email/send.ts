import nodemailer from "nodemailer";

const tx = nodemailer.createTransport({
  host: "smtp.mailkite.dev",
  port: 587,                 // STARTTLS · use 465 for implicit TLS
  auth: {
    user: "mailkite",        // any username works
    pass: process.env.MAILKITE_API_KEY, // your mk_live_… key
  },
});

await tx.sendMail({
  from: "hello@myapp.ai",    // an address on a verified domain
  to: "ada@example.com",
  subject: "Your invoice #1042",
  html: "<p>Thanks! Receipt attached.</p>",
});
