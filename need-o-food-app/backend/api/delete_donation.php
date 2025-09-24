<?php
session_start();
require_once("../connect.php");

header("Content-Type: application/json");

// Ensure user is logged in
if (!isset($_SESSION['email'])) {
    echo json_encode(["error" => "Unauthorized"]);
    exit();
}

// Get ID from request (support both GET & POST JSON)
$input = json_decode(file_get_contents("php://input"), true);
$donation_id = isset($input['id']) ? $input['id'] : ($_GET['id'] ?? null);

if (!$donation_id) {
    echo json_encode(["error" => "No donation ID provided"]);
    exit();
}

$donation_id = mysqli_real_escape_string($connection, $donation_id);

// Find the ID column
$columns_query = "SHOW COLUMNS FROM food_donations";
$columns_result = mysqli_query($connection, $columns_query);

$id_column = null;
while ($column = mysqli_fetch_assoc($columns_result)) {
    if ($column['Key'] == 'PRI' || stripos($column['Field'], 'id') !== false) {
        $id_column = $column['Field'];
        break;
    }
}

if (!$id_column) {
    $id_column = 'donation_id';
}

// Delete donation
$delete_query = "DELETE FROM food_donations WHERE $id_column = '$donation_id'";

if (mysqli_query($connection, $delete_query)) {
    echo json_encode(["success" => true, "message" => "Donation deleted successfully"]);
} else {
    echo json_encode(["error" => "Error deleting donation: " . mysqli_error($connection)]);
}
?>
