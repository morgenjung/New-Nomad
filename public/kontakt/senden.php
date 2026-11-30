<?php
// Kontaktformular von newnomad.de: prüft die Eingaben und schickt sie per E-Mail an New Nomad.
// Es wird nichts gespeichert. Läuft auf dem Webspace bei All-Inkl (PHP).

declare(strict_types=1);

const EMPFAENGER = 'hey@newnomad.de';
const ABSENDER   = 'hey@newnomad.de'; // muss ein Postfach der eigenen Domain sein
const THEMEN     = ['Allgemeine Anfrage', 'N°7', 'N°6', 'N° ONE', 'Einzelne Leistung', 'Werkstatt mieten', 'Werkstattbesuch', 'Frage'];

function weiter(string $ziel): never {
    header('Location: ' . $ziel, true, 303);
    exit;
}
function feld(string $name, int $max): string {
    $wert = $_POST[$name] ?? '';
    if (!is_string($wert)) return '';
    $wert = trim(str_replace("\0", '', $wert));
    return mb_substr($wert, 0, $max);
}
function einzeilig(string $wert): string {
    return trim(preg_replace('/[\r\n\t]+/', ' ', $wert) ?? '');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    weiter('/kontakt/');
}

// Honigtopf: Dieses Feld sehen Menschen nicht. Ist es ausgefüllt, war es ein Bot.
// Der Bot bekommt trotzdem die Danke-Seite, damit er nichts lernt.
if (feld('website', 200) !== '') {
    weiter('/kontakt/danke/');
}

$name      = einzeilig(feld('name', 120));
$email     = einzeilig(feld('email', 200));
$telefon   = einzeilig(feld('telefon', 60));
$thema     = einzeilig(feld('thema', 60));
$nachricht = feld('nachricht', 5000);
$ok        = feld('einwilligung', 5) !== '';

if (!in_array($thema, THEMEN, true)) {
    $thema = THEMEN[0];
}

$fehler = $name === ''
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || mb_strlen($nachricht) < 10
    || !$ok
    || preg_match_all('~https?://~i', $nachricht) > 3;

if ($fehler) {
    weiter('/kontakt/?fehler=eingabe#formular');
}

$text = "Neue Anfrage über newnomad.de\n\n"
    . "Thema:   $thema\n"
    . "Name:    $name\n"
    . "E-Mail:  $email\n"
    . "Telefon: " . ($telefon !== '' ? $telefon : '-') . "\n\n"
    . "Nachricht:\n$nachricht\n";

$betreff = '=?UTF-8?B?' . base64_encode("Anfrage: $thema ($name)") . '?=';
$kopf = [
    'From: New Nomad Webseite <' . ABSENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$gesendet = @mail(EMPFAENGER, $betreff, $text, implode("\r\n", $kopf), '-f ' . ABSENDER);

weiter($gesendet ? '/kontakt/danke/' : '/kontakt/?fehler=versand#formular');
