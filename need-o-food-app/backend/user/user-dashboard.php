<?php
session_start();
include 'connect.php';

// Check if user is logged in
if (!isset($_SESSION['user_id']) || !isset($_SESSION['user_email'])) {
    header("Location: user-signin.php");
    exit();
}

$user_name = $_SESSION['user_name'];
$user_email = $_SESSION['user_email'];
$user_location = $_SESSION['user_location'];
$user_id = $_SESSION['user_id'];

// Get user statistics
$stats_sql = "SELECT 
    (SELECT COUNT(*) FROM food_requests WHERE user_id = ?) as total_requests,
    (SELECT COUNT(*) FROM food_requests WHERE user_id = ? AND status = 'pending') as pending_requests,
    (SELECT COUNT(*) FROM food_requests WHERE user_id = ? AND status = 'completed') as completed_requests";

$stats_stmt = mysqli_prepare($connection, $stats_sql);
mysqli_stmt_bind_param($stats_stmt, "iii", $user_id, $user_id, $user_id);
mysqli_stmt_execute($stats_stmt);
$stats_result = mysqli_stmt_get_result($stats_stmt);
$stats = mysqli_fetch_assoc($stats_result);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Dashboard - Need-O-Food</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
            min-height: 100vh;
        }

        .header {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            padding: 1rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .logo {
            color: white;
            font-size: 1.5rem;
            font-weight: bold;
        }

        .user-info {
            color: white;
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .logout-btn {
            background: #ff4757;
            color: white;
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
        }

        .logout-btn:hover {
            background: #ff3838;
        }

        .dashboard-container {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 2rem;
        }

        .welcome-card {
            background: rgba(255, 255, 255, 0.9);
            padding: 2rem;
            border-radius: 15px;
            margin-bottom: 2rem;
            text-align: center;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin: 2rem 0;
        }

        .stat-card {
            background: rgba(255, 255, 255, 0.9);
            padding: 1.5rem;
            border-radius: 10px;
            text-align: center;
        }

        .stat-number {
            font-size: 2rem;
            font-weight: bold;
            color: #4ecdc4;
        }

        .stat-label {
            color: #666;
            font-size: 0.9rem;
        }

        .dashboard-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
        }

        .dashboard-card {
            background: rgba(255, 255, 255, 0.9);
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            transition: transform 0.3s ease;
            cursor: pointer;
        }

        .dashboard-card:hover {
            transform: translateY(-5px);
        }

        .card-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .card-title {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 0.5rem;
            color: #333;
        }

        .card-description {
            color: #666;
            font-size: 0.9rem;
        }

        .action-btn {
            background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
            color: white;
            padding: 1rem 2rem;
            border: none;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            margin-top: 1rem;
            transition: transform 0.3s ease;
        }

        .action-btn:hover {
            transform: scale(1.05);
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="logo">👥 Need-O-Food User Portal</div>
        <div class="user-info">
            <span>Welcome, <?php echo htmlspecialchars($user_name); ?></span>
            <span>(<?php echo htmlspecialchars($user_location); ?>)</span>
            <a href="logout.php" class="logout-btn">Logout</a>
        </div>
    </header>

    <div class="dashboard-container">
        <div class="welcome-card">
            <h1>User Dashboard</h1>
            <p>Request food assistance and track your applications</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['total_requests'] ?? 0; ?></div>
                <div class="stat-label">Total Requests</div>
            </div>
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['pending_requests'] ?? 0; ?></div>
                <div class="stat-label">Pending Requests</div>
            </div>
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['completed_requests'] ?? 0; ?></div>
                <div class="stat-label">Completed Requests</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">Active</div>
                <div class="stat-label">Account Status</div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="dashboard-card" onclick="location.href='request-food.php'">
                <div class="card-icon">🍽️</div>
                <div class="card-title">Request Food</div>
                <div class="card-description">Submit a new food assistance request</div>
                <a href="request-food.php" class="action-btn">New Request</a>
            </div>

            <div class="dashboard-card" onclick="location.href='my-requests.php'">
                <div class="card-icon">📋</div>
                <div class="card-title">My Requests</div>
                <div class="card-description">View and track your food requests</div>
                <a href="my-requests.php" class="action-btn">View Requests</a>
            </div>

            <div class="dashboard-card" onclick="location.href='user-profile.php'">
                <div class="card-icon">👤</div>
                <div class="card-title">Profile</div>
                <div class="card-description">Update your profile information</div>
                <a href="user-profile.php" class="action-btn">Edit Profile</a>
            </div>

            <div class="dashboard-card" onclick="location.href='donation-history.php'">
                <div class="card-icon">📊</div>
                <div class="card-title">History</div>
                <div class="card-description">View your request history and status</div>
                <a href="donation-history.php" class="action-btn">View History</a>
            </div>
        </div>
    </div>
</body>
</html>