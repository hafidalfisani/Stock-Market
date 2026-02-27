<?php
header("Content-Type: application/json");

$api_key = "LW78OVN86RJCBG4A";
$symbol = $_GET['symbol'] ?? '';

if (!$symbol) {
    echo json_encode(["error" => "Symbol kosong"]);
    exit;
}

$url = "https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=$symbol&apikey=$api_key";

$response = file_get_contents($url);

if ($response) {
    echo $response;
} else {
    echo json_encode(["error" => "Gagal mengambil data"]);
}
?>