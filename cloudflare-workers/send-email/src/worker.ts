// wrangler.jsonc → "compatibility_flags": ["nodejs_compat"]
import { MailKite } from "mailkite";

export default {
  async fetch(_req: Request, env: Env) {
    const mk = new MailKite(env.MAILKITE_API_KEY);
    const { id, status } = await mk.send({
      from: "hello@myapp.ai",
      to: "ada@example.com",
      subject: "Your invoice #1042",
      html: "<p>Thanks! Receipt attached.</p>",
    });
    return Response.json({ id, status });
  },
};
