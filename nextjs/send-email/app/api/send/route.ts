import { MailKite } from "mailkite";

const mk = new MailKite(process.env.MAILKITE_API_KEY);

export async function POST() {
  const { id, status } = await mk.send({
    from: "hello@myapp.ai",
    to: "ada@example.com",
    subject: "Your invoice #1042",
    html: "<p>Thanks! Receipt attached.</p>",
  });
  return Response.json({ id, status });
}
