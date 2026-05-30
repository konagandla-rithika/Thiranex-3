-- E-Commerce Database Setup Script
-- Run this script in MySQL to initialize the database with demo data

-- Create database
CREATE DATABASE IF NOT EXISTS ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ecommerce_db;

-- The tables will be created automatically by Spring Boot (ddl-auto: update)
-- But you can manually create them with the following commands if needed:

-- Users Table (auto-created by JPA)
-- CREATE TABLE users (
--   id BIGINT PRIMARY KEY AUTO_INCREMENT,
--   name VARCHAR(255) NOT NULL,
--   email VARCHAR(255) UNIQUE NOT NULL,
--   password VARCHAR(255) NOT NULL,
--   role VARCHAR(50) NOT NULL
-- );

-- Products Table (auto-created by JPA)
-- CREATE TABLE products (
--   id BIGINT PRIMARY KEY AUTO_INCREMENT,
--   name VARCHAR(255) NOT NULL,
--   description TEXT,
--   price DOUBLE NOT NULL,
--   quantity INT NOT NULL,
--   category VARCHAR(100) NOT NULL,
--   image_url VARCHAR(255)
-- );

-- Insert Demo Users
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@example.com', 'admin123', 'ADMIN');

INSERT INTO users (name, email, password, role) VALUES 
('John Doe', 'user@example.com', 'user123', 'USER');

INSERT INTO users (name, email, password, role) VALUES 
('Jane Smith', 'jane@example.com', 'password123', 'USER');

-- Insert Sample Products - Electronics
INSERT INTO products (name, description, price, quantity, category, image_url) VALUES 
('MacBook Pro 14', 'Powerful laptop with M1 Pro chip, 16GB RAM, 512GB SSD', 149999, 5, 'Electronics', 'https://via.placeholder.com/200?text=MacBook+Pro'),
('iPhone 14 Pro', 'Latest iPhone with 48MP camera and A16 Bionic chip', 99999, 10, 'Electronics', 'https://via.placeholder.com/200?text=iPhone+14'),
('iPad Air 5', 'Versatile tablet with M1 chip and beautiful display', 69999, 8, 'Electronics', 'https://via.placeholder.com/200?text=iPad+Air'),
('AirPods Pro 2', 'Premium wireless earbuds with active noise cancellation', 29999, 20, 'Electronics', 'https://via.placeholder.com/200?text=AirPods+Pro'),
('Apple Watch Series 8', 'Latest smartwatch with advanced health features', 39999, 15, 'Electronics', 'https://via.placeholder.com/200?text=Apple+Watch');

-- Insert Sample Products - Clothing
INSERT INTO products (name, description, price, quantity, category, image_url) VALUES 
('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt in various colors', 599, 100, 'Clothing', 'https://via.placeholder.com/200?text=T-Shirt'),
('Denim Jeans', 'Classic blue denim jeans with comfortable fit', 1299, 50, 'Clothing', 'https://via.placeholder.com/200?text=Jeans'),
('Casual Sneakers', 'Comfortable sneakers perfect for everyday wear', 2999, 30, 'Clothing', 'https://via.placeholder.com/200?text=Sneakers'),
('Winter Jacket', 'Warm and stylish winter jacket with water resistance', 4999, 25, 'Clothing', 'https://via.placeholder.com/200?text=Winter+Jacket'),
('Summer Dress', 'Light and breathable summer dress for hot weather', 1599, 40, 'Clothing', 'https://via.placeholder.com/200?text=Summer+Dress');

-- Insert Sample Products - Books
INSERT INTO products (name, description, price, quantity, category, image_url) VALUES 
('Clean Code', 'A Handbook of Agile Software Craftsmanship by Robert C. Martin', 799, 50, 'Books', 'https://via.placeholder.com/200?text=Clean+Code'),
('Design Patterns', 'Elements of Reusable Object-Oriented Software', 899, 40, 'Books', 'https://via.placeholder.com/200?text=Design+Patterns'),
('The Pragmatic Programmer', 'Your Journey to Mastery in Software Development', 749, 35, 'Books', 'https://via.placeholder.com/200?text=Pragmatic+Programmer'),
('Cracking the Coding Interview', 'Essential guide for technical interviews', 699, 60, 'Books', 'https://via.placeholder.com/200?text=Cracking+Interviews'),
('JavaScript: The Good Parts', 'Essential guide to JavaScript programming', 549, 55, 'Books', 'https://via.placeholder.com/200?text=JavaScript+Good+Parts');

-- Insert Sample Products - Home & Kitchen
INSERT INTO products (name, description, price, quantity, category, image_url) VALUES 
('Stainless Steel Cookware Set', 'Complete 8-piece cookware set with lids', 3499, 20, 'Home & Kitchen', 'https://via.placeholder.com/200?text=Cookware+Set'),
('Non-Stick Frying Pan', 'Durable non-stick frying pan for everyday cooking', 899, 50, 'Home & Kitchen', 'https://via.placeholder.com/200?text=Frying+Pan'),
('Blender Pro 3000', 'Powerful blender for smoothies and soups', 1999, 15, 'Home & Kitchen', 'https://via.placeholder.com/200?text=Blender'),
('Coffee Maker', 'Programmable coffee maker with thermal carafe', 1299, 25, 'Home & Kitchen', 'https://via.placeholder.com/200?text=Coffee+Maker'),
('Toaster Oven', 'Compact toaster oven with multiple cooking functions', 2499, 18, 'Home & Kitchen', 'https://via.placeholder.com/200?text=Toaster+Oven');

-- Verify data was inserted
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_products FROM products;

-- Query to view all users
SELECT * FROM users;

-- Query to view all products
SELECT * FROM products ORDER BY category;

-- Query to verify by category
SELECT category, COUNT(*) as count FROM products GROUP BY category;
