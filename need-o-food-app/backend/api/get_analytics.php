<?php
header("Content-Type: application/json");
require_once("../connect.php");

try {
    $data = [];

    $result = mysqli_query($connection, "SELECT COUNT(*) AS count FROM login");
    $data['totalUsers'] = mysqli_fetch_assoc($result)['count'];

    $result = mysqli_query($connection, "SELECT COUNT(*) AS count FROM user_feedback");
    $data['totalFeedbacks'] = mysqli_fetch_assoc($result)['count'];

    $result = mysqli_query($connection, "SELECT COUNT(*) AS count FROM food_donations");
    $data['totalDonations'] = mysqli_fetch_assoc($result)['count'];

    echo json_encode($data);
} catch (Exception $e) {
    echo json_encode(["error" => "Database query failed"]);
}
