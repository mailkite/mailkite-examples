import { MailKite } from "mailkite";

const mk = new MailKite(process.env.MAILKITE_API_KEY);

export default defineEventHandler(async () => {
  const { id, status } = await mk.send({
    from: "hello@myapp.ai",
    to: "ada@example.com",
    subject: "Your invoice #1042",
    html: "<p>Thanks! Receipt attached.</p>",
  });
  return { id, status };
});
