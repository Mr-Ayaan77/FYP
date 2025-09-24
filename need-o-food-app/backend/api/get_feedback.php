<?php
header("Content-Type: application/json");
include("../connect.php");

$response = ["success" => false, "feedback" => []];

$query = "SELECT * FROM user_feedback";
$result = mysqli_query($connection, $query);

if ($result) {
    $feedback = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $feedback[] = $row;
    }
    $response["success"] = true;
    $response["feedback"] = $feedback;
} else {
    $response["error"] = mysqli_error($connection);
}

echo json_encode($response);
?>
