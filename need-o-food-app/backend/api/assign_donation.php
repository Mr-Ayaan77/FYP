<?php
header('Content-Type: application/json');
session_start();
include("../connect.php");

if (!isset($_SESSION['email'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['donation_id']) || !isset($data['volunteer_name']) || !isset($data['volunteer_phone'])) {
    echo json_encode(["error" => "Missing required fields"]);
    exit();
}

$id = mysqli_real_escape_string($connection, $data['donation_id']);
$name = mysqli_real_escape_string($connection, $data['volunteer_name']);
$phone = mysqli_real_escape_string($connection, $data['volunteer_phone']);
$status = mysqli_real_escape_string($connection, $data['assignment_status']);
$notes = mysqli_real_escape_string($connection, $data['notes'] ?? '');

$query = "UPDATE food_donations 
          SET assigned_to='$name', volunteer_phone='$phone', status='$status', notes='$notes' 
          WHERE id='$id'";

if (mysqli_query($connection, $query)) {
    echo json_encode(["success" => true, "message" => "Donation assigned successfully"]);
} else {
    echo json_encode(["error" => "Database error"]);
}
