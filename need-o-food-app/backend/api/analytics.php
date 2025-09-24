<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // for local dev
include("../connect.php");

// Get counts
$response = [
    "totalUsers" => 0,
    "feedbacks" => 0,
    "donations" => 0
];

// Total Users
$query = "SELECT COUNT(*) as count FROM login";
$result = mysqli_query($connection, $query);
if ($row = mysqli_fetch_assoc($result)) {
    $response['totalUsers'] = (int)$row['count'];
}

// Feedbacks
$query = "SELECT COUNT(*) as count FROM user_feedback";
$result = mysqli_query($connection, $query);
if ($row = mysqli_fetch_assoc($result)) {
    $response['feedbacks'] = (int)$row['count'];
}

// Donations
$query = "SELECT COUNT(*) as count FROM food_donations";
$result = mysqli_query($connection, $query);
if ($row = mysqli_fetch_assoc($result)) {
    $response['donations'] = (int)$row['count'];
}

echo json_encode($response);
?>
