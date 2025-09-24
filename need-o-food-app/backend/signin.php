<?php
session_start();
include 'connect.php';

$msg = '';

if (isset($_POST['sign'])) {
    $email = trim($_POST['email']);
    $password = $_POST['password'];

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $msg = "Invalid email format.";
    } else {
        $sql = "SELECT * FROM admin WHERE email = ?";
        $stmt = mysqli_prepare($connection, $sql);
        mysqli_stmt_bind_param($stmt, "s", $email);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);

        if ($result && mysqli_num_rows($result) === 1) {
            $row = mysqli_fetch_assoc($result);
            if (password_verify($password, $row['password'])) {
                // Login success - store session data
                $_SESSION['email'] = $row['email'];
                $_SESSION['name'] = $row['name'];
                $_SESSION['location'] = $row['location'];
                $_SESSION['Aid'] = $row['Aid'];

                header("Location: admin.php");
                exit();
            } else {
                $msg = "Incorrect password.";
            }
        } else {
            $msg = "Account does not exist.";
        }

        mysqli_stmt_close($stmt);
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Login</title>
    <link rel="stylesheet" href="formstyle.css" />
</head>
<body>
    <div class="container">
        <form action="" method="post" id="form">
            <span class="title">Login</span>
            <br /><br />

            <div class="input-group">
                <label for="email">Email</label>
                <input type="text" id="email" name="email" required />
            </div>

            <div class="input-group">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" required />
            </div>

            <?php if ($msg): ?>
            <div class="error-message" style="color:red; margin-bottom:10px;">
                <?php echo htmlspecialchars($msg); ?>
            </div>
            <?php endif; ?>

            <button type="submit" name="sign">Login</button>

            <div class="login-signup">
                <span class="text">Don't have an account?
                    <a href="signup.php" class="text login-link">Register</a>
                </span>
            </div>
        </form>
    </div>
</body>
</html>
