-- Create database
CREATE DATABASE IF NOT EXISTS need;
USE need;

-- Admin table (existing)
CREATE TABLE IF NOT EXISTS admin (
    Aid int(11) NOT NULL AUTO_INCREMENT,
    name varchar(255) NOT NULL,
    email varchar(255) NOT NULL UNIQUE,
    password varchar(255) NOT NULL,
    location varchar(255) NOT NULL,
    address text NOT NULL,
    created_at timestamp DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (Aid)
);

-- Users table for people requesting food
CREATE TABLE IF NOT EXISTS users (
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
);

-- Delivery personnel table
CREATE TABLE IF NOT EXISTS delivery_personnel (
    delivery_id int(11) NOT NULL AUTO_INCREMENT,
    name varchar(255) NOT NULL,
    email varchar(255) NOT NULL UNIQUE,
    password varchar(255) NOT NULL,
    phone varchar(20) NOT NULL,
    location varchar(255) NOT NULL,
    address text NOT NULL,
    status enum('active', 'inactive', 'suspended') DEFAULT 'active',
    created_at timestamp DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (delivery_id)
);