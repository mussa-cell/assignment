<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $cart = json_decode($_POST['cart'], true);

    $total = 0;
    $data = "name\t\t\tprice\t\tqty\n";
    $data .="====\t\t\t====\t\t===\n";
    foreach ($cart as $item) {
        $total += $item['price'] * $item['qty'];
        $data .= "{$item['name']}\t\t\t{$item['price']}\t\t{$item['qty']}\n";
    }

$data .= "\nTotal: MK $total";

$file = fopen("receipt.txt", "w+");
    if (!$file) {
        die("Unable to create receipt file.");
    }
    else{
    fwrite($file, $data);
    fclose($file);


session_start();
$_SESSION['success'] = true;
header("Location: /pages/sales.php");
exit();
    }
}
