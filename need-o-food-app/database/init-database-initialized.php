<?php
// Database initialization script
$host = "localhost";
$username = "root";
$password = "";
$database = "demo";

// Create connection
$connection = mysqli_connect($host, $username, $password);

if (!$connection) {
    die("Connection failed: " . mysqli_connect_error());
}

// Create database if it doesn't exist
$create_db_sql = "CREATE DATABASE IF NOT EXISTS $database";
if (mysqli_query($connection, $create_db_sql)) {
    echo "Database '$database' created successfully or already exists.<br>";
} else {
    echo "Error creating database: " . mysqli_error($connection) . "<br>";
}

// Select database
mysqli_select_db($connection, $database);
mysqli_set_charset($connection, "utf8mb4");

// Read and execute SQL file
$sql_file = 'database-schema.sql';
if (file_exists($sql_file)) {
    $sql_content = file_get_contents($sql_file);
    $sql_statements = explode(';', $sql_content);
    
    foreach ($sql_statements as $statement) {
        $statement = trim($statement);
        if (!empty($statement)) {
            if (mysqli_query($connection, $statement)) {
                // Success - you can uncomment this for detailed output
                // echo "Executed: " . substr($statement, 0, 50) . "...<br>";
            } else {
                echo "Error executing statement: " . mysqli_error($connection) . "<br>";
                echo "Statement: " . $statement . "<br><br>";
            }
        }
    }
    echo "Database tables initialized successfully!<br>";
} else {
    // Create tables directly if SQL file doesn't exist
    $tables = [
        // Admin table
        "CREATE TABLE IF NOT EXISTS admin (
            Aid int(11) NOT NULL AUTO_INCREMENT,
            name varchar(255) NOT NULL,
            email varchar(255) NOT NULL UNIQUE,
            password varchar(255) NOT NULL,
            location varchar(255) NOT NULL,
            address text NOT NULL,
            created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (Aid)
        )",
        
        // Users table
        "CREATE TABLE IF NOT EXISTS users (
            user_id int(11) NOT NULL AUTO_INCREMENT,
            name varchar(255) NOT NULL,
            email varchar(255) NOT NULL UNIQUE,
            password varchar(255) NOT NULL,
            phone varchar(20) NOT NULL,
            location varchar(255) NOT NULL,
            address text NOT NULL,
            status enum('active', 'inactive', 'suspended') DEFAULT 'active',
            created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (user_id)
        )",
        
        // Delivery personnel table
        "CREATE TABLE IF NOT EXISTS delivery_personnel (
            delivery_id int(11) NOT NULL AUTO_INCREMENT,
            name varchar(255) NOT NULL,
            email varchar(255) NOT NULL UNIQUE,
            password varchar(255) NOT NULL,
            phone varchar(20) NOT NULL,
            location varchar(255) NOT NULL,
            address text NOT NULL,
            vehicle_type varchar(50) NOT NULL,
            license_number varchar(100) NOT NULL,
            status enum('available', 'busy', 'offline') DEFAULT 'available',
            rating decimal(3,2) DEFAULT 5.00,
            total_deliveries int(11) DEFAULT 0,
            created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (delivery_id)
        )",
        
        // Food donations table
        "CREATE TABLE IF NOT EXISTS food_donations (
            donation_id int(11) NOT NULL AUTO_INCREMENT,
            donor_name varchar(255) NOT NULL,
            donor_email varchar(255) NOT NULL,
            donor_phone varchar(20) NOT NULL,
            food_type varchar(255) NOT NULL,
            quantity int(11) NOT NULL,
            unit varchar(50) NOT NULL,
            expiry_date date NOT NULL,
            pickup_address text NOT NULL,
            pickup_location varchar(255) NOT NULL,
            status enum('pending', 'approved', 'assigned', 'collected', 'delivered', 'cancelled') DEFAULT 'pending',
            admin_id int(11),
            notes text,
            created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (donation_id),
            FOREIGN KEY (admin_id) REFERENCES admin(Aid) ON DELETE SET NULL
        )",
        
        // Food requests table
        "CREATE TABLE IF NOT EXISTS food_requests (
            request_id int(11) NOT NULL AUTO_INCREMENT,
            user_id int(11) NOT NULL,
            food_type varchar(255) NOT NULL,
            quantity int(11) NOT NULL,
            urgency enum('low', 'medium', 'high', 'critical') DEFAULT 'medium',
            reason text NOT NULL,
            delivery_address text NOT NULL,
            delivery_location varchar(255) NOT NULL,
            preferred_time varchar(100),
            status enum('pending', 'approved', 'assigned', 'in_transit', 'delivered', 'cancelled', 'completed') DEFAULT 'pending',
            admin_id int(11),
            notes text,
            created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (request_id),
            FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
            FOREIGN KEY (admin_id) REFERENCES admin(Aid) ON DELETE SET NULL
        )",
        
        // Delivery assignments table
        "CREATE TABLE IF NOT EXISTS delivery_assignments (
            assignment_id int(11) NOT NULL AUTO_INCREMENT,
            donation_id int(11),
            request_id int(11),
            delivery_id int(11) NOT NULL,
            admin_id int(11) NOT NULL,
            pickup_address text NOT NULL,
            delivery_address text NOT NULL,
            pickup_time datetime,
            delivery_time datetime,
            status enum('assigned', 'picked_up', 'in_transit', 'delivered', 'cancelled', 'completed') DEFAULT 'assigned',
            delivery_notes text,
            rating int(1) CHECK (rating >= 1 AND rating <= 5),
            feedback text,
            created_at timestamp DEFAULT CURRENT_TIMESTAMP,
            updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (assignment_id),
            FOREIGN KEY (donation_id) REFERENCES food_donations(donation_id) ON DELETE CASCADE,
            FOREIGN KEY (request_id) REFERENCES food_requests(request_id) ON DELETE CASCADE,
            FOREIGN KEY (delivery_id) REFERENCES delivery_personnel(delivery_id) ON DELETE CASCADE,
            FOREIGN KEY (admin_id) REFERENCES admin(Aid) ON DELETE CASCADE
        )"
    ];
    
    foreach ($tables as $table_sql) {
        if (mysqli_query($connection, $table_sql)) {
            echo "Table created successfully.<br>";
        } else {
            echo "Error creating table: " . mysqli_error($connection) . "<br>";
        }
    }
}

// Create a default admin user (password: admin123)
$admin_password = password_hash('admin123', PASSWORD_DEFAULT);
$admin_sql = "INSERT INTO admin (name, email, password, location, address) VALUES 
    ('System Admin', 'admin@needofood.com', '$admin_password', 'Chennai', 'Admin Office, Chennai, Tamil Nadu') 
    ON DUPLICATE KEY UPDATE name=name";

if (mysqli_query($connection, $admin_sql)) {
    echo "Default admin user created/updated successfully.<br>";
    echo "Admin Login: admin@needofood.com<br>";
    echo "Admin Password: admin123<br><br>";
} else {
    echo "Error creating admin user: " . mysqli_error($connection) . "<br>";
}

echo "<h3>Database initialization completed!</h3>";
echo "<p><a href='index.html'>Go to Home Page</a></p>";

mysqli_close($connection);
?>