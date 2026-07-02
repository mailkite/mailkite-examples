// No SDK — one POST with the built-in fetch.
const res = await fetch("https://api.mailkite.dev/v1/send", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.MAILKITE_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    from: "hello@myapp.ai",
    to: "ada@example.com",
    subject: "Your invoice #1042",
    html: "<p>Thanks! Receipt attached.</p>",
  }),
});

const { id, status } = await res.json();
