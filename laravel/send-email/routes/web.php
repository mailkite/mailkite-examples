<?php
use MailKite\Client;

Route::post('/send', function () {
    $mk = new Client(env('MAILKITE_API_KEY'));
    $res = $mk->send([
        'from' => 'hello@myapp.ai',
        'to' => 'ada@example.com',
        'subject' => 'Your invoice #1042',
        'html' => '<p>Thanks! Receipt attached.</p>',
    ]);
    return response()->json($res);
});
