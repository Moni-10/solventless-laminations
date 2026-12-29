<?php

require __DIR__ . '/mail-config.php';   // sender, addresses and Google link are written there
$to = MMW_MAIL_TO;
$site = MMW_SITE;
$from = MMW_MAIL_FROM;
$google_url = MMW_GOOGLE_RELAY_URL;
$google_key = MMW_GOOGLE_RELAY_SECRET;
$log = __DIR__ . '/sendmail-log.txt';

header('Content-Type: application/json; charset=utf-8');

function reply($code, $ok, $error = '') {
	http_response_code($code);
	echo json_encode(array('ok' => $ok, 'error' => $error));
	exit;
}

/* Answers the visitor now and lets this script go on. The mail server needs several seconds, and nobody should wait for it. */
function reply_and_continue() {
	ignore_user_abort(true);
	@set_time_limit(120);
	$json = json_encode(array('ok' => true, 'error' => ''));
	while (ob_get_level() > 0) ob_end_clean();
	header('Content-Length: ' . strlen($json));
	header('Connection: close');
	echo $json;
	flush();
	if (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
	elseif (function_exists('litespeed_finish_request')) litespeed_finish_request();
}

/* adds one line to the log, Indian time; a log problem never stops the enquiry. True when the line is saved. */
function log_line($text) {
	global $log;
	$now = new DateTime('now', new DateTimeZone('Asia/Kolkata'));
	$text = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $text));
	return @file_put_contents($log, '[' . $now->format('Y-m-d H:i:s') . '] ' . $text . "\n", FILE_APPEND | LOCK_EX) !== false;
}

/* single line, no control characters, limited length */
function field($name, $max = 150) {
	$v = isset($_POST[$name]) && is_string($_POST[$name]) ? $_POST[$name] : '';
	$v = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $v));
	return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, false, 'method');
if (field('website') !== '') reply(400, false, 'spam');   // hidden field, only bots fill it

$name     = field('name');
$email    = field('email');
$company  = field('company');
$code     = field('code', 6);
$phone    = $code . ' ' . field('phone', 20);
$machine  = field('machine');
$size     = field('size', 60);
$price    = field('price', 40);
$location = field('location');
$message  = isset($_POST['message']) && is_string($_POST['message']) ? trim(substr($_POST['message'], 0, 3000)) : '';

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/^\+\d{1,4} [\d\s-]{6,20}$/', $phone)) {
	reply(422, false, 'invalid');
}
// Same rules as js/lam-enquiry.js: a name has letters and no digits, an Indian mobile has 10 digits and starts with 6-9
if (preg_match('/[0-9]/', $name) || !preg_match('/^[\p{L}\p{M}][\p{L}\p{M} .,\'’()-]+$/u', $name)) reply(422, false, 'name');
if ($code === '+91' && !preg_match('/^[6-9]\d{9}$/', preg_replace('/\D/', '', field('phone', 20)))) reply(422, false, 'phone');

$rows = array('Name' => $name, 'Email' => $email, 'Phone' => $phone, 'Product' => $machine !== '' ? $machine : 'General Enquiry');
if ($size !== '') $rows += array('Size' => $size, 'Price shown' => $price);
$rows += array('Company' => $company !== '' ? $company : '-', 'Location' => $location !== '' ? $location : '-', 'Message' => $message !== '' ? $message : '-');
$text = "New Website Enquiry - Solventless Lamination Machine\nWebsite: $site\n\n";
$html = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>New Website Enquiry</title></head>'
	. '<body style="margin:0;padding:24px 28px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#222222">'
	. '<h2 style="margin:0 0 8px;color:#8a5410;font-size:22px">New Website Enquiry - Solventless Lamination Machine</h2>'
	. '<p style="margin:0 0 20px;font-size:15px;color:#444444"><strong>Website:</strong> ' . $site . '</p><div style="font-size:16px;line-height:2">';
foreach ($rows as $label => $value) {
	$text .= "$label: $value\n";
	$html .= "<strong>$label:</strong> " . nl2br(htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')) . '<br>';
}
$text .= "\nEnquiry received from $site.";
$html .= '</div><p style="margin:25px 0 0;font-size:12px;color:#777777">Enquiry received from <strong>' . $site . '</strong>.</p></body></html>';
// Text and HTML version. Base64 keeps the lines short, so no mail server has to change the message.
$boundary = 'mmw-' . bin2hex(random_bytes(12));
$body = '';
foreach (array('text/plain' => $text, 'text/html' => $html) as $type => $part) {
	$body .= "--$boundary\r\nContent-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
		. chunk_split(base64_encode(preg_replace('/\r\n|\r|\n/', "\r\n", $part)), 76, "\r\n");
}
$body .= "--$boundary--\r\n";

$product = $machine !== '' ? $machine : 'Contact';
// Written before the mail is sent, so the enquiry is safe even if the mail fails
$saved = log_line("Received: $name <$email> | Phone: $phone | Company: " . ($company !== '' ? $company : '-') . " | Product: $product"
	. ($size !== '' ? " | Size: $size | Price shown: $price" : '')
	. ' | Location: ' . ($location !== '' ? $location : '-') . ' | Message: ' . ($message !== '' ? $message : '-'));

$subject = "New Enquiry - $site - " . ($machine !== '' ? $machine : 'General Enquiry');
if (preg_match('/[^\x20-\x7E]/', $subject)) $subject = "New Enquiry - $site";   // a mail header takes plain letters only
$headers = "From: " . MMW_MAIL_FROM_NAME . " <$from>\r\n"
	. "Reply-To: $email\r\n"   // "Reply" answers the customer
	. 'Date: ' . date(DATE_RFC2822) . "\r\n"
	. "MIME-Version: 1.0\r\n"
	. "Content-Type: multipart/alternative; boundary=\"$boundary\"";

// The enquiry is safe in the log: answer first, send the mail after that. Without the log the visitor waits, to hear if the mail failed.
if ($saved) reply_and_continue();

// -f sets the return address to the same domain, which SPF and DMARC check.
function send_to($box) {
	global $subject, $body, $headers, $from;
	$id = 'Message-ID: <' . bin2hex(random_bytes(16)) . strrchr($from, '@') . ">\r\n";
	return @mail($box, $subject, $body, $id . $headers, '-f' . $from);
}
/* Google sends the mail to the addresses written in the script. Returns true, or the reason why not. */
function send_by_google() {
	global $google_url, $google_key, $subject, $text, $html, $email, $site;
	if ($google_url === '') return 'not set';
	if (!function_exists('curl_init')) return 'curl missing';
	$c = curl_init($google_url);
	curl_setopt_array($c, array(CURLOPT_POST => true, CURLOPT_HTTPHEADER => array('Content-Type: application/json'), CURLOPT_RETURNTRANSFER => true,
		CURLOPT_POSTFIELDS => json_encode(array('key' => $google_key, 'subject' => $subject, 'text' => $text, 'html' => $html, 'replyTo' => $email, 'name' => MMW_MAIL_FROM_NAME), JSON_INVALID_UTF8_SUBSTITUTE),
		CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 3, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 30));
	$answer = curl_exec($c);
	$why = $answer === false ? curl_error($c) : 'HTTP ' . curl_getinfo($c, CURLINFO_HTTP_CODE) . ' ' . substr(trim(strip_tags($answer)), 0, 120);
	$json = json_decode((string)$answer, true);
	return is_array($json) && !empty($json['ok']) ? true : $why;
}
$google = send_by_google();
// One e-mail for all mailboxes is the fastest. If the server refuses it, each mailbox is tried on its own.
$failed = array();
if ($google !== true && !send_to(implode(', ', $to))) {
	foreach ($to as $box) if (!send_to($box)) $failed[] = $box;
}
$sent = count($to) - count($failed);
log_line("Enquiry from $name <$email> | Product: $product | IP: " . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '-')
	. ' | Google: ' . ($google === true ? 'sent' : $google) . ' | PHP mail: ' . ($google === true ? 'not needed' : "$sent/" . count($to)) . ($failed ? ' | FAILED: ' . implode(', ', $failed) : ''));
if ($sent === 0) error_log('enquiry.php: the server did not accept the enquiry e-mail');
if (!$saved) reply($sent > 0 ? 200 : 500, $sent > 0, $sent > 0 ? '' : 'mail');
