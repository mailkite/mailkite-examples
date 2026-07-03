import { MailKite } from "mailkite";

const mk = new MailKite(process.env.MAILKITE_API_KEY);

// Deploys as a Vercel Function — same code on Netlify or any Node runtime.
export async function POST() {
  const { id, status } = await mk.send({
    from: "hello@myapp.ai",
    to: "ada@example.com",
    subject: "Your invoice #1042",
    html: "<p>Thanks! Receipt attached.</p>",
  });
  return Response.json({ id, status });
}
