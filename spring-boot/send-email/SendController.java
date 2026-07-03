@RestController
public class SendController {
    private final MailKite mk = new MailKite(System.getenv("MAILKITE_API_KEY"));

    @PostMapping("/send")
    public Object send() {
        return mk.send(Map.of(
            "from", "hello@myapp.ai",
            "to", "ada@example.com",
            "subject", "Your invoice #1042",
            "html", "<p>Thanks! Receipt attached.</p>"
        ));
    }
}
