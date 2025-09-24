<?php
session_start();
include 'connect.php';

$msg = '';

if (isset($_POST['sign'])) {
    // Sanitize and get inputs
    $username = trim($_POST['username']);
    $email = trim($_POST['email']);
    $password = $_POST['password'];
    $location = trim($_POST['district']);
    $address = trim($_POST['address']);

    // Basic validations
    if (empty($username) || empty($email) || empty($password) || empty($location) || empty($address)) {
        $msg = "Please fill all the fields.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $msg = "Invalid email format.";
    } elseif (strlen($password) < 6) {
        $msg = "Password must be at least 6 characters.";
    } else {
        // Check if email exists
        $sql = "SELECT 1 FROM admin WHERE email = ?";
        $stmt = mysqli_prepare($connection, $sql);
        mysqli_stmt_bind_param($stmt, "s", $email);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_store_result($stmt);

        if (mysqli_stmt_num_rows($stmt) > 0) {
            $msg = "An account with this email already exists.";
        } else {
            mysqli_stmt_close($stmt);

            // Insert new user
            $pass_hash = password_hash($password, PASSWORD_DEFAULT);
            $insert_sql = "INSERT INTO admin (name, email, password, location, address) VALUES (?, ?, ?, ?, ?)";
            $insert_stmt = mysqli_prepare($connection, $insert_sql);
            mysqli_stmt_bind_param($insert_stmt, "sssss", $username, $email, $pass_hash, $location, $address);

            if (mysqli_stmt_execute($insert_stmt)) {
                // Redirect to signin on success
                header("Location: signin.php");
                exit();
            } else {
                $msg = "Error while creating account. Please try again.";
            }
            mysqli_stmt_close($insert_stmt);
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Register</title>
    <link rel="stylesheet" href="formstyle.css" />
</head>
<body>
    <div class="container">
        <form action="" method="post" id="form">
            <span class="title">Register</span>
            <br /><br />

            <div class="input-group">
                <label for="username">Name</label>
                <input type="text" id="username" name="username" required />
            </div>

            <div class="input-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required />
            </div>

            <div class="input-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required />
            </div>

            <div class="input-group">
                <label for="address">Address</label>
                <textarea id="address" name="address" required></textarea>
            </div>

            <div class="input-group">
                <label for="district">District</label>
                <select id="district" name="district" required>
                    <option value="">Select district</option>
                    <option value="chennai">Chennai</option>
                    <option value="kancheepuram">Kancheepuram</option>
                    <option value="thiruvallur">Thiruvallur</option>
                    <option value="vellore">Vellore</option>
                    <option value="madurai" selected>Madurai</option>
                    <!-- Add other districts as needed -->
                </select>
            </div>

            <?php if ($msg): ?>
            <div class="error-message" style="color:red; margin-bottom:10px;">
                <?php echo htmlspecialchars($msg); ?>
            </div>
            <?php endif; ?>

            <button type="submit" name="sign">Register</button>

            <div class="login-signup">
                <span class="text">Already a member?
                    <a href="signin.php" class="text login-link">Login Now</a>
                </span>
            </div>
        </form>
    </div>
</body>
</html>
