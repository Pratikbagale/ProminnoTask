# Admin Login
POST :
http://localhost:3000/api/auth/login

{
  "email": "admin@gmail.com",
  "password": "admin123"
}

# Token:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Nywicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc0NDI3MjI1LCJleHAiOjE3NzQ1MTM2MjV9.ssSYoVIXVEeTlIxygLvvsXdPWEi-h6f6RiVSLcC4LZI


# Create Seller
POST: 
http://localhost:3000/api/admin/create-seller

{
  "name": "Seller1",
  "email": "seller1@gmail.com",
  "password": "123456"
}

{
  "name": "Seller2",
  "email": "seller2@gmail.com",
  "password": "1234567"
}
# Seller Login
POST
http://localhost:3000/api/auth/login

# Token For Seller1: 
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OCwicm9sZSI6InNlbGxlciIsImlhdCI6MTc3NDQyNzY5MywiZXhwIjoxNzc0NTE0MDkzfQ.eC5qhXnh5PUeLmJIltpBEEvVY6sAOix6YUFGNmYDRFI

{
  "email": "seller1@gmail.com",
  "password": "123456"
}

# Token For Seller2: 
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OSwicm9sZSI6InNlbGxlciIsImlhdCI6MTc3NDQzMjc1NCwiZXhwIjoxNzc0NTE5MTU0fQ.2Teh1rK3PZ0tGShMqjpR2iwX_VV5chjfTCf8yPWXPzU

{
  "email": "seller2@gmail.com",
  "password": "1234567"
}
 

 

# Add Products
POST
http://localhost:3000/api/products

Token = seller token

add in Body- form-data

# Get Products
GET
http://localhost:3000/api/products?page=1

Authorization: Bearer SELLER_TOKEN

# Download PDF
GET
http://localhost:3000/api/products/1/pdf


# Database

Database name: prominno

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('admin','seller')
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  seller_id INT,
  title VARCHAR(255),
  description TEXT,
  price DECIMAL(10,2),
  image_url VARCHAR(255),
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);