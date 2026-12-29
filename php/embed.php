<?php
// Same-origin deployment below the main document root.
(static function () {
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if (!$root || !str_starts_with(__DIR__ . '/', $root . '/')) {
        throw new RuntimeException('Use the JavaScript embed for aliased paths.');
    }
    $path = substr(__DIR__, strlen($root));
    echo '<script src="' . implode('/', array_map('rawurlencode', explode('/', $path))) . '/form.js"></script>';
})();
