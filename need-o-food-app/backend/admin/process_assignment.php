<?php
session_start();
include("connect.php");

// Require login
if (!isset($_SESSION['email'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Invalid request method']);
    exit();
}

// Parse and sanitize input
$data = json_decode(file_get_contents('php://input'), true);
if (!$data) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON input']);
    exit();
}

$donation_id = isset($data['donation_id']) ? intval($data['donation_id']) : 0;
$id_column = isset($data['id_column']) ? preg_replace('/[^a-zA-Z0-9_]/', '', $data['id_column']) : '';
$volunteer_name = isset($data['volunteer_name']) ? trim($data['volunteer_name']) : '';
$volunteer_phone = isset($data['volunteer_phone']) ? trim($data['volunteer_phone']) : '';
$assignment_status = isset($data['assignment_status']) ? trim($data['assignment_status']) : '';
$notes = isset($data['notes']) ? trim($data['notes']) : '';

// Validate required fields
if (!$donation_id || !$id_column || !$volunteer_name || !$volunteer_phone || !$assignment_status) {
    http_response_code(422);
    echo json_encode(['error' => 'Missing required fields']);
    exit();
}

// Escape strings for SQL
$volunteer_name_esc = mysqli_real_escape_string($connection, $volunteer_name);
$volunteer_phone_esc = mysqli_real_escape_string($connection, $volunteer_phone);
$assignment_status_esc = mysqli_real_escape_string($connection, $assignment_status);
$notes_esc = mysqli_real_escape_string($connection, $notes);

// 1️⃣ Ensure the assignment table exists
$check_table_query = "SHOW TABLES LIKE 'donation_assignments'";
$table_result = mysqli_query($connection, $check_table_query);
if (!$table_result) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error checking table']);
    exit();
}

if (mysqli_num_rows($table_result) === 0) {
    $create_table_query = "CREATE TABLE donation_assignments (
        assignment_id INT AUTO_INCREMENT PRIMARY KEY,
        donation_id INT NOT NULL,
        volunteer_name VARCHAR(255) NOT NULL,
        volunteer_phone VARCHAR(20) NOT NULL,
        status VARCHAR(50) NOT NULL,
        notes TEXT,
        assigned_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";
    if (!mysqli_query($connection, $create_table_query)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create assignments table']);
        exit();
    }
}

// 2️⃣ Insert assignment record using prepared statements to avoid SQL injection
$stmt = $connection->prepare("INSERT INTO donation_assignments (donation_id, volunteer_name, volunteer_phone, status, notes) VALUES (?, ?, ?, ?, ?)");
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to prepare statement']);
    exit();
}

$stmt->bind_param("issss", $donation_id, $volunteer_name, $volunteer_phone, $assignment_status, $notes);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to insert assignment: ' . $stmt->error]);
    $stmt->close();
    exit();
}
$stmt->close();

// 3️⃣ Update donation status using prepared statements
$update_sql = "UPDATE food_donations SET status = 'Assigned' WHERE $id_column = ?";
$update_stmt = $connection->prepare($update_sql);
if (!$update_stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to prepare update statement']);
    exit();
}
$update_stmt->bind_param("i", $donation_id);
if (!$update_stmt->execute()) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to update donation status: ' . $update_stmt->error]);
    $update_stmt->close();
    exit();
}
$update_stmt->close();

echo json_encode(['success' => true, 'message' => "Donation successfully assigned to $volunteer_name"]);
