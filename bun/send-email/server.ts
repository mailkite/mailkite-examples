import { MailKite } from "mailkite";

const mk = new MailKite(Bun.env.MAILKITE_API_KEY);

Bun.serve({
  async fetch() {
    const { id, status } = await mk.send({
      from: "hello@myapp.ai",
      to: "ada@example.com",
      subject: "Your invoice #1042",
      html: "<p>Thanks! Receipt attached.</p>",
    });
    return Response.json({ id, status });
  },
});
