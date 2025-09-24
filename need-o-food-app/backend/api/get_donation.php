<?php
header('Content-Type: application/json');
session_start();
include("../connect.php");

if (!isset($_SESSION['email'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

if (!isset($_GET['id'])) {
    echo json_encode(["error" => "No donation ID provided"]);
    exit();
}

$id = mysqli_real_escape_string($connection, $_GET['id']);
$result = mysqli_query($connection, "SELECT * FROM food_donations WHERE id = '$id' LIMIT 1");

if ($row = mysqli_fetch_assoc($result)) {
    echo json_encode($row);
} else {
    echo json_encode(["error" => "Donation not found"]);
}
