import { MailKite } from "npm:mailkite";

const mk = new MailKite(Deno.env.get("MAILKITE_API_KEY"));

Deno.serve(async () => {
  const { id, status } = await mk.send({
    from: "hello@myapp.ai",
    to: "ada@example.com",
    subject: "Your invoice #1042",
    html: "<p>Thanks! Receipt attached.</p>",
  });
  return Response.json({ id, status });
});
