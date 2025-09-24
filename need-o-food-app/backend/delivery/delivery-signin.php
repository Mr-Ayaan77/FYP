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
        $sql = "SELECT * FROM delivery_personnel WHERE email = ?";
        $stmt = mysqli_prepare($connection, $sql);
        mysqli_stmt_bind_param($stmt, "s", $email);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);

        if ($result && mysqli_num_rows($result) === 1) {
            $row = mysqli_fetch_assoc($result);
            if (password_verify($password, $row['password'])) {
                // Login success - store session data
                $_SESSION['delivery_email'] = $row['email'];
                $_SESSION['delivery_name'] = $row['name'];
                $_SESSION['delivery_location'] = $row['location'];
                $_SESSION['delivery_id'] = $row['delivery_id'];
                $_SESSION['portal_type'] = 'delivery';

                header("Location: delivery-dashboard.php");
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
    <title>Delivery Login - Need-O-Food</title>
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
        <h1>Delivery Portal Login</h1>
        <p>Access your delivery management dashboard</p>
    </div>

    <div class="container">
        <form action="" method="post" id="form">
            <span class="title">Delivery Login</span>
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
                    <a href="delivery-signup.php" class="text login-link">Register as Delivery Personnel</a>
                </span>
            </div>
        </form>
    </div>
</body>
</html>