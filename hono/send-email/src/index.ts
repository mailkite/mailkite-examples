import { Hono } from "hono";
import { MailKite } from "mailkite";

const app = new Hono();

app.post("/send", async (c) => {
  const mk = new MailKite(c.env.MAILKITE_API_KEY);
  const { id, status } = await mk.send({
    from: "hello@myapp.ai",
    to: "ada@example.com",
    subject: "Your invoice #1042",
    html: "<p>Thanks! Receipt attached.</p>",
  });
  return c.json({ id, status });
});

export default app;
