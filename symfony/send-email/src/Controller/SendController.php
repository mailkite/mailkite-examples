<?php
use MailKite\Client;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SendController
{
    #[Route('/send', methods: ['POST'])]
    public function send(): JsonResponse
    {
        $mk = new Client($_ENV['MAILKITE_API_KEY']);
        return new JsonResponse($mk->send([
            'from' => 'hello@myapp.ai',
            'to' => 'ada@example.com',
            'subject' => 'Your invoice #1042',
            'html' => '<p>Thanks! Receipt attached.</p>',
        ]));
    }
}
