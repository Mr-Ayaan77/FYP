<?php
session_start();
require_once("../connect.php");

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["error" => "Invalid request method"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

$email = mysqli_real_escape_string($connection, $data['email'] ?? '');
$password = mysqli_real_escape_string($connection, $data['password'] ?? '');

if (!$email || !$password) {
    echo json_encode(["error" => "Email and password are required"]);
    exit();
}

$sql = "SELECT * FROM admin WHERE email='$email'";
$result = mysqli_query($connection, $sql);

if (mysqli_num_rows($result) === 1) {
    $row = mysqli_fetch_assoc($result);

    if (password_verify($password, $row['password'])) {
        $_SESSION['email'] = $row['email'];
        $_SESSION['name'] = $row['name'];
        $_SESSION['location'] = $row['location'];
        $_SESSION['Aid'] = $row['Aid'];

        echo json_encode([
            "success" => true,
            "name" => $row['name'],
            "email" => $row['email'],
            "role" => "admin"
        ]);
    } else {
        echo json_encode(["error" => "Invalid password"]);
    }
} else {
    echo json_encode(["error" => "Account does not exist"]);
}
?>
