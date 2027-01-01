<?php
$unit = 150;
$bill = 0;

if ($unit <= 50) {
    $bill = $unit * 0.50;
}
elseif ($unit <= 150) {
    $bill = (50 * 0.50) + (($unit - 50) * 0.75);
}
elseif ($unit <= 250) {
    $bill = (50 * 0.50) + (100 * 0.75) + (($unit - 150) * 1.20);
}
else {
    $bill = (50 * 0.50) + (100 * 0.75) + (100 * 1.20) + (($unit - 250) * 1.50);
}

$surcharge = $bill * 0.20;
$total = $bill + $surcharge;

echo "Electricity Bill = " . $total;
?>