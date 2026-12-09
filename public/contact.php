<?php
// Receives the contact form and emails it. Needs PHP hosting, such as Hostinger.

// FROM_ADDRESS must be a mailbox on this website's domain, or the mail may be rejected or marked as spam.
const TO_ADDRESS = 'hello@genratecode.com';
const FROM_ADDRESS = 'hello@genratecode.com';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $ok): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

// Removes line breaks and other control characters, so a value cannot add email headers.
function clean_line($value): string
{
    return is_string($value) ? trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value)) : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}

// JSON only: other websites cannot send it here from a visitor's browser.
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, false);
}

$raw = file_get_contents('php://input', false, null, 0, 40001);
if ($raw === false || strlen($raw) > 40000) {
    respond(413, false);
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, false);
}

// Hidden field that people never see. If it is filled in, a bot did it: pretend it worked.
if (!empty($data['hp_check'])) {
    respond(200, true);
}

$name = clean_line($data['name'] ?? '');
$email = clean_line($data['email'] ?? '');
$message = is_string($data['message'] ?? null) ? trim($data['message']) : '';
$services = is_array($data['services'] ?? null)
    ? array_filter(array_map('clean_line', array_slice($data['services'], 0, 10)))
    : [];

if ($name === '' || strlen($name) > 400 || strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false);
}

$body = "Name: $name\n"
    . "Email: $email\n"
    . 'Services: ' . ($services ? implode(', ', $services) : 'Not selected') . "\n\n"
    . "Message:\n" . ($message !== '' ? $message : '(no message)') . "\n";

$subject = '=?UTF-8?B?' . base64_encode("New website enquiry from $name") . '?=';

$headers = implode("\r\n", [
    'From: Genrate Code Website <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);

$sent = mail(TO_ADDRESS, $subject, chunk_split(base64_encode($body)), $headers, '-f' . FROM_ADDRESS);

respond($sent ? 200 : 500, $sent);
