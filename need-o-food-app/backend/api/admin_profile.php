<?php
header('Content-Type: application/json');
include("../connect.php");
session_start();

// Check admin login
if (!isset($_SESSION['email']) || $_SESSION['role'] !== 'admin') {
    echo json_encode(["error" => "Unauthorized"]);
    exit();
}

if (!isset($_SESSION['Aid'])) {
    echo json_encode(["error" => "Admin ID not set"]);
    exit();
}

$id = intval($_SESSION['Aid']);

$sql = "SELECT * FROM food_donations WHERE assigned_to = $id";
$result = mysqli_query($connection, $sql);

$donations = [];
while ($row = mysqli_fetch_assoc($result)) {
    $donations[] = $row;
}

echo json_encode([
    "assignedDonations" => $donations
]);
