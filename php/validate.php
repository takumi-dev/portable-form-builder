<?php
declare(strict_types=1);

function visibleField(array $field, array $values): bool {
    if (empty($field['conditions'])) return true;
    $results = [];
    foreach ($field['conditions'] as $condition) {
        $a = $values[$condition['id']] ?? null;
        $b = $condition['value'];
        $results[] = $a !== null && match ($condition['op']) {
            '=' => $a === $b,
            '!=' => $a !== $b,
            'contains' => str_contains($a, $b),
            '>' => is_numeric($a) && is_numeric($b) && (float)$a > (float)$b,
            '<' => is_numeric($a) && is_numeric($b) && (float)$a < (float)$b,
            default => false
        };
    }
    return ($field['match'] ?? 'all') === 'any' ? in_array(true, $results, true) : !in_array(false, $results, true);
}
function readFileField(string $id, array &$files): string {
    $upload = $_FILES[$id] ?? null;
    if (!$upload || $upload['error'] === UPLOAD_ERR_NO_FILE) return '';
    ensure($upload['error'] === UPLOAD_ERR_OK && is_uploaded_file($upload['tmp_name'])
        && $upload['size'] > 0 && $upload['size'] <= 2097152 && count($files) < 5);
    $path = $upload['tmp_name'];
    $ext = ['image/png'=>'png','image/jpeg'=>'jpg','application/pdf'=>'pdf'][(new finfo(FILEINFO_MIME_TYPE))->file($path)] ?? '';
    ensure($ext !== '');
    $data = file_get_contents($path);
    if ($ext === 'pdf') ensure(str_starts_with($data,'%PDF-') && str_contains(substr($data,-1024),'%%EOF'));
    else {
        $dimensions = @getimagesize($path);
        ensure($dimensions && $dimensions[0] * $dimensions[1] <= 20000000);
    }
    $name = $id . '.' . $ext;
    $files[$name] = $data;
    return $name;
}
function answers(array $project): array {
    $values = $files = $labels = [];
    $email = '';
    $patterns = ['digits'=>'[0-9]+','letters'=>'[A-Za-z ]+','alnum'=>'[A-Za-z0-9]+','kana'=>'[ァ-ヿー　 ]+','postcode'=>'[0-9]{7}'];
    foreach ($project['fields'] as $f) {
        $id = $f['id'];
        $type = $f['type'];
        if (!empty($f['disabled']) || !visibleField($f, $values) || in_array($type,['section','step','image','note','divider'],true)) continue;
        if ($type === 'repeat') {
            $list = $_POST[$id] ?? [];
            ensure(is_array($list) && array_is_list($list) && count($list) <= 10);
            foreach ($list as $s) ensure(is_string($s) && mb_check_encoding($s,'UTF-8') && mb_strlen($s) <= 300 && !str_contains($s,chr(0)) && (empty($f['required']) || trim($s) !== ''));
            $v = implode(', ', $list);
        } elseif ($type === 'file') {
            $v = readFileField($id,$files);
        } elseif ($type === 'calc') {
            // A hidden or disabled dependency removes the whole branch.
            if (!isset($values[$f['source']])) continue;
            $source = $values[$f['source']];
            $v = '';
            if ($source !== '') {
                $product = (int)$source * ($f['factor'] ?? 1);
                ensure(abs($product) <= 9007199254740991);
                $result = $product + ($f['add'] ?? 0);
                ensure(abs($result) <= 9007199254740991);
                $v = (string)$result;
            }
        } else {
            $v = post($id);
            ensure(mb_strlen($v) <= match ($type) {'textarea'=>4000,'signature'=>500000,default=>300});
        }
        ensure(empty($f['required']) || trim($v) !== '');
        if ($v !== '') {
            if ($type === 'email') {
                ensure(!preg_match('/[\r\n]/',$v) && (bool)filter_var($v,FILTER_VALIDATE_EMAIL));
                if (!$email) $email = $v;
            }
            if ($type === 'url') ensure((bool)filter_var($v,FILTER_VALIDATE_URL) && preg_match('~^https?://~i',$v));
            if (in_array($type,['checkbox','switch'],true)) ensure($v === '1');
            if (in_array($type,['select','rating','radio'],true)) ensure(in_array($v,$f['options'],true));
            if (in_array($type,['number','range'],true)) {
                ensure((bool)preg_match('/^-?\d{1,7}$/D',$v) && (int)$v >= ($f['min'] ?? -1000000) && (int)$v <= ($f['max'] ?? 1000000));
            }
            if ($type === 'date' || $type === 'time') {
                $format = $type === 'date' ? 'Y-m-d' : 'H:i';
                $date = DateTimeImmutable::createFromFormat('!' . $format,$v);
                ensure($date && $date->format($format) === $v);
            }
            if ($type === 'signature') {
                ensure(str_starts_with($v,'data:image/png;base64,') && count($files) < 5);
                $png = base64_decode(substr($v,22),true);
                $dim = $png ? @getimagesizefromstring($png) : false;
                ensure($dim && $dim[0] === 900 && $dim[1] === 250 && $dim[2] === IMAGETYPE_PNG);
                $v = $id . '.png';
                $files[$v] = $png;
            }
            $rule = match ($type) {'postal'=>'postcode','kana'=>'kana',default=>$f['validation'] ?? ''};
            if ($rule) ensure((bool)preg_match('/^'.$patterns[$rule].'$/uD',$v));
        }
        $values[$id] = $v;
        $labels[$id] = $f['label'];
    }
    ensure(strlen(json_encode($values, JSON_THROW_ON_ERROR)) <= 60000);
    return [$values,$labels,$files,$email];
}
