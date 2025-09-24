<?php
session_start();
include 'connect.php';

$msg = '';

if (isset($_POST['sign'])) {
    // Sanitize and get inputs
    $username = trim($_POST['username']);
    $email = trim($_POST['email']);
    $password = $_POST['password'];
    $phone = trim($_POST['phone']);
    $location = trim($_POST['district']);
    $address = trim($_POST['address']);
    $vehicle_type = trim($_POST['vehicle_type']);
    $license_number = trim($_POST['license_number']);

    // Basic validations
    if (empty($username) || empty($email) || empty($password) || empty($phone) || empty($location) || empty($address) || empty($vehicle_type) || empty($license_number)) {
        $msg = "Please fill all the fields.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $msg = "Invalid email format.";
    } elseif (strlen($password) < 6) {
        $msg = "Password must be at least 6 characters.";
    } else {
        // Check if email exists
        $sql = "SELECT 1 FROM delivery_personnel WHERE email = ?";
        $stmt = mysqli_prepare($connection, $sql);
        mysqli_stmt_bind_param($stmt, "s", $email);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_store_result($stmt);

        if (mysqli_stmt_num_rows($stmt) > 0) {
            $msg = "An account with this email already exists.";
        } else {
            mysqli_stmt_close($stmt);

            // Insert new delivery personnel
            $pass_hash = password_hash($password, PASSWORD_DEFAULT);
            $insert_sql = "INSERT INTO delivery_personnel (name, email, password, phone, location, address, vehicle_type, license_number, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'available', NOW())";
            $insert_stmt = mysqli_prepare($connection, $insert_sql);
            mysqli_stmt_bind_param($insert_stmt, "ssssssss", $username, $email, $pass_hash, $phone, $location, $address, $vehicle_type, $license_number);

            if (mysqli_stmt_execute($insert_stmt)) {
                // Redirect to signin on success
                header("Location: delivery-signin.php");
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
    <title>Delivery Registration - Need-O-Food</title>
    <link rel="stylesheet" href="formstyle.css" />
    <style>
        .portal-header {
            text-align: center;
            color: white;
            margin-bottom: 2rem;
        }
        
        .portal-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
        }
        
        .back-btn {
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
        }
        
        .back-btn:hover {
            background: rgba(255, 255, 255, 0.3);
        }
    </style>
</head>
<body>
    <a href="index.html" class="back-btn">← Back to Home</a>
    
    <div class="portal-header">
        <div class="portal-icon">🚚</div>
        <h1>Delivery Personnel Registration</h1>
        <p>Join our delivery network</p>
    </div>

    <div class="container">
        <form action="" method="post" id="form">
            <span class="title">Register as Delivery Personnel</span>
            <br /><br />

            <div class="input-group">
                <label for="username">Full Name</label>
                <input type="text" id="username" name="username" required />
            </div>

            <div class="input-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required />
            </div>

            <div class="input-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" required />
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
                    <option value="madurai">Madurai</option>
                    <option value="coimbatore">Coimbatore</option>
                    <option value="salem">Salem</option>
                    <option value="tirupur">Tirupur</option>
                </select>
            </div>

            <div class="input-group">
                <label for="vehicle_type">Vehicle Type</label>
                <select id="vehicle_type" name="vehicle_type" required>
                    <option value="">Select vehicle type</option>
                    <option value="motorcycle">Motorcycle</option>
                    <option value="car">Car</option>
                    <option value="van">Van</option>
                    <option value="truck">Truck</option>
                    <option value="bicycle">Bicycle</option>
                </select>
            </div>

            <div class="input-group">
                <label for="license_number">License Number</label>
                <input type="text" id="license_number" name="license_number" required />
            </div>

            <?php if ($msg): ?>
            <div class="error-message" style="color:red; margin-bottom:10px;">
                <?php echo htmlspecialchars($msg); ?>
            </div>
            <?php endif; ?>

            <button type="submit" name="sign">Register</button>

            <div class="login-signup">
                <span class="text">Already have an account?
                    <a href="delivery-signin.php" class="text login-link">Login Now</a>
                </span>
            </div>
        </form>
    </div>
</body>
</html>