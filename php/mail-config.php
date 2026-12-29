<?php
declare(strict_types=1);

// No host, port or recipient is ever taken from the public submission.
function validAddress(string $address): bool {
    return !preg_match('/[\r\n]/', $address) && (bool)filter_var($address, FILTER_VALIDATE_EMAIL);
}

function mailSettings(array $p, bool $test): array {
    $mode = post('transport');
    if (!in_array($mode, ['off','local','smtp'], true)) throw new InvalidArgumentException('mode');
    $cfg = ['transport'=>$mode, 'host'=>'', 'port'=>'', 'user'=>'', 'password'=>'',
        'to'=>'', 'from'=>'', 'reply'=>'', 'replyTo'=>'', 'route'=>'', 'equals'=>'', 'destination'=>''];
    if ($mode === 'off') {
        if ($test || post('storage') === 'none') throw new InvalidArgumentException('mode');
        return $cfg;
    }

    foreach (['to','from'] as $field) {
        $cfg[$field] = post($field);
        if (!validAddress($cfg[$field])) throw new InvalidArgumentException('address');
    }
    if ($mode === 'smtp') {
        foreach (['host','port','user','password'] as $field) $cfg[$field] = post($field);
        if (!extension_loaded('openssl') || !in_array($cfg['port'], ['587','465'], true)
            || trim($cfg['user']) === '' || $cfg['password'] === ''
            || preg_match('/[\r\n]/', $cfg['user'].$cfg['password'])
            || !str_contains($cfg['host'], '.') || filter_var($cfg['host'], FILTER_VALIDATE_IP)
            || !filter_var($cfg['host'], FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME)) {
            throw new InvalidArgumentException('smtp');
        }
    } elseif (!function_exists('mail')) {
        throw new InvalidArgumentException('local');
    }
    if ($test) return $cfg; // Always send a fixed test to the main inbox only.
    $cfg['reply'] = post('reply');
    $cfg['replyTo'] = post('replyTo');
    if ($cfg['reply'] && !post('secret')) throw new InvalidArgumentException('turnstile');
    if (($cfg['reply'] || $cfg['replyTo']) &&
        !array_filter($p['fields'], fn($f)=>$f['type'] === 'email' && empty($f['disabled']))) {
        throw new InvalidArgumentException('emailField');
    }
    if (post('route') !== '') {
        foreach (['route','equals','destination'] as $field) $cfg[$field] = post($field);
        if (!validAddress($cfg['destination']) || !in_array($cfg['route'], array_column($p['fields'],'id'), true)) {
            throw new InvalidArgumentException('route');
        }
    }
    return $cfg;
}
