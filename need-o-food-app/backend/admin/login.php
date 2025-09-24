<?php
session_start();
include '../connection.php';

$acc = 0; // Account exists flag
$msg = 0; // Message flag

// ================= SIGNUP PROCESS =================
if (isset($_POST['signup'])) {
    $username = $_POST['name'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $location = $_POST['district'];

    $pass = password_hash($password, PASSWORD_DEFAULT);
    $sql = "SELECT * FROM admin WHERE email='$email'";
    $result = mysqli_query($connection, $sql);
    $num = mysqli_num_rows($result);

    if ($num == 1) {
        $acc = 1; // account already exists
    } else {
        $query = "INSERT INTO admin(name,email,password,location) VALUES('$username','$email','$pass','$location')";
        $query_run = mysqli_query($connection, $query);
        if ($query_run) {
            $msg = 2; // account created successfully
        } else {
            $msg = 3; // failed to save
        }
    }
}

// ================= LOGIN PROCESS =================
if (isset($_POST['Login'])) {
    $email = $_POST['email'];
    $password = $_POST['password'];
    $sanitized_emailid = mysqli_real_escape_string($connection, $email);
    $sanitized_password = mysqli_real_escape_string($connection, $password);

    $sql = "SELECT * FROM admin WHERE email='$sanitized_emailid'";
    $result = mysqli_query($connection, $sql);
    $num = mysqli_num_rows($result);

    if ($num == 1) {
        while ($row = mysqli_fetch_assoc($result)) {
            if (password_verify($sanitized_password, $row['password'])) {
                $_SESSION['email'] = $email;
                $_SESSION['name'] = $row['name'];
                $_SESSION['location'] = $row['location'];
                $_SESSION['Aid'] = $row['Aid'];
                header("location:admin.php");
                exit();
            } else {
                $msg = 1; // wrong password
            }
        }
    } else {
        $msg = 4; // account does not exist
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- ===== Iconscout CSS ===== -->
    <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.0/css/line.css">
    <!-- ===== CSS ===== -->
    <link rel="stylesheet" href="formstyle.css">
    <title>Admin Login & Signup</title>
</head>
<body>

<div class="container">
    <div class="forms">

        <!-- LOGIN FORM -->
        <div class="form login">
            <?php
            if ($msg == 1) echo '<p style="color:crimson;text-align:center;">Incorrect password</p>';
            if ($msg == 4) echo '<p style="color:crimson;text-align:center;">Account does not exist</p>';
            if ($msg == 2) echo '<p style="color:green;text-align:center;">Account created successfully! Please login.</p>';
            ?>
            <span class="title">Login</span>
            <form method="post">
                <div class="input-field">
                    <input type="text" placeholder="Enter your email" name="email" required>
                    <i class="uil uil-envelope icon"></i>
                </div>
                <div class="input-field">
                    <input type="password" id="login-password" name="password" placeholder="Enter your password" required>
                    <i class="uil uil-lock icon"></i>
                    <i class="uil uil-eye-slash showHidePw"></i>
                </div>
                <div class="input-field button">
                    <button type="submit" name="Login">Login</button>
                </div>
            </form>
            <div class="login-signup">
                <span class="text">Not a member?
                    <a href="#" class="text signup-link">Signup Now</a>
                </span>
            </div>
        </div>

        <!-- SIGNUP FORM -->
        <div class="form signup">
            <?php
            if ($acc == 1) echo '<p style="color:crimson;text-align:center;">Account already exists</p>';
            if ($msg == 3) echo '<p style="color:crimson;text-align:center;">Error creating account</p>';
            ?>
            <span class="title">Registration</span>
            <form method="post">
                <div class="input-field">
                    <input type="text" placeholder="Enter your name" name="name" required>
                    <i class="uil uil-user"></i>
                </div>
                <div class="input-field">
                    <input type="text" placeholder="Enter your email" name="email" required>
                    <i class="uil uil-envelope icon"></i>
                </div>
                <div class="input-field">
                    <select id="district" name="district" style="padding:10px; padding-left: 20px;">
                        <option value="lahore">Lahore</option>
                    </select>
                    <i class="uil uil-map-marker icon"></i>
                </div>
                <div class="input-field">
                    <input type="password" id="signup-password" name="password" placeholder="Create a password" required>
                    <i class="uil uil-lock icon"></i>
                    <i class="uil uil-eye-slash showHidePw"></i>
                </div>
                <div class="input-field button">
                    <button type="submit" name="signup">Signup</button>
                </div>
            </form>
            <div class="login-signup">
                <span class="text">Already a member?
                    <a href="#" class="text login-link">Login Now</a>
                </span>
            </div>
        </div>

    </div>
</div>

<script src="login.js"></script>
</body>
</html>
