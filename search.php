
<?php

header('Content-Type: application/json');


$data = json_decode(file_get_contents('data.json'), true);

$query = isset($_GET['q']) ? strtolower(trim($_GET['q'])) : '';

$results = [];

if ($query !== '') {
    foreach ($data as $item) {
        if (
            strpos(strtolower($item['name']), $query) !== false ||
            strpos(strtolower($item['text']), $query) !== false
        ) {
            $results[] = $item;
        }
    }
}

echo json_encode($results);
