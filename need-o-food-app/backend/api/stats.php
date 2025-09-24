<?php
header('Content-Type: application/json');
include("../connect.php");
session_start();

// Check login and role
if (!isset($_SESSION['email']) || $_SESSION['role'] !== 'admin') {
    echo json_encode(["error" => "Unauthorized"]);
    exit();
}

// Get counts
$userCount = mysqli_fetch_assoc(mysqli_query($connection, "SELECT COUNT(*) as count FROM login"))['count'];
$feedbackCount = mysqli_fetch_assoc(mysqli_query($connection, "SELECT COUNT(*) as count FROM user_feedback"))['count'];
$donationCount = mysqli_fetch_assoc(mysqli_query($connection, "SELECT COUNT(*) as count FROM food_donations"))['count'];

// Get recent donations
$recentDonations = [];
$result = mysqli_query($connection, "SELECT * FROM food_donations ORDER BY date DESC LIMIT 10");
while ($row = mysqli_fetch_assoc($result)) {
    $recentDonations[] = $row;
}

// Send JSON response
echo json_encode([
    "stats" => [
        "users" => $userCount,
        "feedbacks" => $feedbackCount,
        "donations" => $donationCount
    ],
    "recent" => $recentDonations
]);
