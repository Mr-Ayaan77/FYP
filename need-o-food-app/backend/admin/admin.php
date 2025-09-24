<?php
session_start();
include 'connect.php';

// Check if user is logged in as admin
if (!isset($_SESSION['Aid']) || !isset($_SESSION['email'])) {
    header("Location: signin.php");
    exit();
}

$admin_name = $_SESSION['name'];
$admin_email = $_SESSION['email'];
$admin_location = $_SESSION['location'];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Need-O-Food</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
            color: #667eea;
        }

        .stat-label {
            color: #666;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="logo">Need-O-Food Admin</div>
        <div class="user-info">
            <span>Welcome, <?php echo htmlspecialchars($admin_name); ?></span>
            <span>(<?php echo htmlspecialchars($admin_location); ?>)</span>
            <a href="logout.php" class="logout-btn">Logout</a>
        </div>
    </header>

    <div class="dashboard-container">
        <div class="welcome-card">
            <h1>Admin Dashboard</h1>
            <p>Manage your food distribution network efficiently</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">0</div>
                <div class="stat-label">Total Donations</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">0</div>
                <div class="stat-label">Active Requests</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">0</div>
                <div class="stat-label">Deliveries Today</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">0</div>
                <div class="stat-label">Registered Users</div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="dashboard-card" onclick="location.href='analytics.php'">
                <div class="card-icon">📊</div>
                <div class="card-title">Analytics</div>
                <div class="card-description">View detailed reports and statistics</div>
            </div>

            <div class="dashboard-card" onclick="location.href='donate.php'">
                <div class="card-icon">🍽️</div>
                <div class="card-title">Manage Donations</div>
                <div class="card-description">Track and manage food donations</div>
            </div>

            <div class="dashboard-card" onclick="location.href='assign.php'">
                <div class="card-icon">🚚</div>
                <div class="card-title">Assign Deliveries</div>
                <div class="card-description">Assign food deliveries to delivery personnel</div>
            </div>

            <div class="dashboard-card" onclick="location.href='feedback.php'">
                <div class="card-icon">💬</div>
                <div class="card-title">Feedback</div>
                <div class="card-description">View user feedback and reviews</div>
            </div>

            <div class="dashboard-card" onclick="location.href='adminprofile.php'">
                <div class="card-icon">👤</div>
                <div class="card-title">Profile Settings</div>
                <div class="card-description">Manage your admin profile</div>
            </div>

            <div class="dashboard-card" onclick="location.href='process_assignment.php'">
                <div class="card-icon">⚙️</div>
                <div class="card-title">Process Management</div>
                <div class="card-description">Handle assignment processes</div>
            </div>
        </div>
    </div>
</body>
</html>