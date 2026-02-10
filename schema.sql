CREATE DATABASE rentit_africa;
USE rentit_africa;

-- USERS
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(50),
    role ENUM('owner','technician','transporter','shipper') NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CATEGORIES
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

-- EQUIPMENT
CREATE TABLE equipment (
    equipment_id INT AUTO_INCREMENT PRIMARY KEY,
    owner_id INT NOT NULL,
    category_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    capacity VARCHAR(100),
    location VARCHAR(150),
    image_url VARCHAR(255),
    status ENUM('available','rented','inactive') DEFAULT 'available',
    FOREIGN KEY (owner_id) REFERENCES users(user_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- LOADS
CREATE TABLE loads (
    load_id INT AUTO_INCREMENT PRIMARY KEY,
    shipper_id INT NOT NULL,
    origin VARCHAR(150) NOT NULL,
    destination VARCHAR(150) NOT NULL,
    distance_km INT,
    load_type VARCHAR(100),
    description TEXT,
    weight_tons DECIMAL(10,2),
    truck_required VARCHAR(100),
    rate_usd DECIMAL(10,2),
    load_date DATE,
    FOREIGN KEY (shipper_id) REFERENCES users(user_id)
);

-- SAMPLE USERS
INSERT INTO users (name, email, phone, role, password_hash) VALUES
('John Moyo', 'john.moyo@example.com', '+263771111111', 'shipper', 'pass1'),
('Sarah Dube', 'sarah.dube@example.com', '+263772222222', 'owner', 'pass2');

-- SAMPLE CATEGORIES
INSERT INTO categories (name, description) VALUES
('Trucks', 'Heavy trucks for transport'),
('Trailers', 'Truck trailers'),
('Construction', 'Construction machinery'),
('Agriculture', 'Farming equipment');

-- SAMPLE EQUIPMENT
INSERT INTO equipment (owner_id, category_id, name, description, capacity, location, image_url)
VALUES
(2, 1, 'Tipper Truck', '30-ton tipper truck', '30 tons', 'Harare', 'trucks.jpg'),
(2, 2, 'Trailer', 'Heavy-duty trailer', '40 tons', 'Bulawayo', 'trailer.jpg');

-- SAMPLE LOADS
INSERT INTO loads (shipper_id, origin, destination, distance_km, load_type, description, weight_tons, truck_required, rate_usd, load_date)
VALUES
(1, 'Harare', 'Bulawayo', 450, 'General Freight', 'Maize (50 tons)', 50, 'Side Tipper', 1200, '2026-02-10'),
(1, 'Chinhoyi', 'Harare', 120, 'Construction Materials', 'Cement Bags (25 tons)', 25, 'Flatbed Truck', 750, '2026-02-09');