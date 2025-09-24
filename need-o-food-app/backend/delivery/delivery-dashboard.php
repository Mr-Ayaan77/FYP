<?php
session_start();
include 'connect.php';

// Check if delivery personnel is logged in
if (!isset($_SESSION['delivery_id']) || !isset($_SESSION['delivery_email'])) {
    header("Location: delivery-signin.php");
    exit();
}

$delivery_name = $_SESSION['delivery_name'];
$delivery_email = $_SESSION['delivery_email'];
$delivery_location = $_SESSION['delivery_location'];
$delivery_id = $_SESSION['delivery_id'];

// Get delivery statistics
$stats_sql = "SELECT 
    (SELECT COUNT(*) FROM delivery_assignments WHERE delivery_id = ?) as total_deliveries,
    (SELECT COUNT(*) FROM delivery_assignments WHERE delivery_id = ? AND status = 'assigned') as pending_deliveries,
    (SELECT COUNT(*) FROM delivery_assignments WHERE delivery_id = ? AND status = 'completed') as completed_deliveries,
    (SELECT COUNT(*) FROM delivery_assignments WHERE delivery_id = ? AND DATE(created_at) = CURDATE()) as today_deliveries";

$stats_stmt = mysqli_prepare($connection, $stats_sql);
mysqli_stmt_bind_param($stats_stmt, "iiii", $delivery_id, $delivery_id, $delivery_id, $delivery_id);
mysqli_stmt_execute($stats_stmt);
$stats_result = mysqli_stmt_get_result($stats_stmt);
$stats = mysqli_fetch_assoc($stats_result);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Delivery Dashboard - Need-O-Food</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #45b7d1 0%, #2980b9 100%);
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
            color: #45b7d1;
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
            background: linear-gradient(135deg, #45b7d1 0%, #2980b9 100%);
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

        .status-badge {
            display: inline-block;
            padding: 0.3rem 1rem;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: bold;
            background: #2ecc71;
            color: white;
            margin-top: 0.5rem;
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="logo">🚚 Need-O-Food Delivery Portal</div>
        <div class="user-info">
            <span>Welcome, <?php echo htmlspecialchars($delivery_name); ?></span>
            <span>(<?php echo htmlspecialchars($delivery_location); ?>)</span>
            <a href="logout.php" class="logout-btn">Logout</a>
        </div>
    </header>

    <div class="dashboard-container">
        <div class="welcome-card">
            <h1>Delivery Dashboard</h1>
            <p>Manage your food delivery assignments efficiently</p>
            <div class="status-badge">Available for Delivery</div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['total_deliveries'] ?? 0; ?></div>
                <div class="stat-label">Total Deliveries</div>
            </div>
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['pending_deliveries'] ?? 0; ?></div>
                <div class="stat-label">Pending Deliveries</div>
            </div>
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['completed_deliveries'] ?? 0; ?></div>
                <div class="stat-label">Completed Deliveries</div>
            </div>
            <div class="stat-card">
                <div class="stat-number"><?php echo $stats['today_deliveries'] ?? 0; ?></div>
                <div class="stat-label">Today's Deliveries</div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="dashboard-card" onclick="location.href='my-deliveries.php'">
                <div class="card-icon">📦</div>
                <div class="card-title">My Deliveries</div>
                <div class="card-description">View and manage your assigned deliveries</div>
                <a href="my-deliveries.php" class="action-btn">View Deliveries</a>
            </div>

            <div class="dashboard-card" onclick="location.href='delivery-history.php'">
                <div class="card-icon">📊</div>
                <div class="card-title">Delivery History</div>
                <div class="card-description">Track your delivery performance and history</div>
                <a href="delivery-history.php" class="action-btn">View History</a>
            </div>

            <div class="dashboard-card" onclick="location.href='delivery-profile.php'">
                <div class="card-icon">👤</div>
                <div class="card-title">Profile Settings</div>
                <div class="card-description">Update your profile and vehicle information</div>
                <a href="delivery-profile.php" class="action-btn">Edit Profile</a>
            </div>

            <div class="dashboard-card" onclick="location.href='earnings.php'">
                <div class="card-icon">💰</div>
                <div class="card-title">Earnings</div>
                <div class="card-description">Track your earnings and payment history</div>
                <a href="earnings.php" class="action-btn">View Earnings</a>
            </div>
        </div>
    </div>
</body>
</html>