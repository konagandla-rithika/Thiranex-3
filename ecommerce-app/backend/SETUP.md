# Backend Setup Instructions

## Quick Start

### 1. Prerequisites
- Java 11 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

### 2. Database Configuration

1. Start MySQL server
2. Create database and user:

```sql
CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user with credentials from application.properties
-- Database: ecommerce_db
-- Username: root
-- Password: Root
```

### 3. Build and Run

```bash
# Navigate to backend directory
cd backend

# Clean and install dependencies
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start at: **http://localhost:8080**

### 4. Verify Backend is Running

Open your browser and visit:
```
http://localhost:8080
```

You should see the Spring Boot application response.

## Database Setup Notes

The `application.properties` file is configured with:
- **Database URL**: jdbc:mysql://localhost:3306/ecommerce_db
- **Username**: root
- **Password**: Root
- **DDL Auto**: update (creates tables automatically)

The first time the application runs, it will automatically create all required tables.

## Create Demo Data (Optional)

You can create demo users by:

1. Using the frontend signup form
2. Or inserting directly into database:

```sql
-- Insert demo admin user
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@example.com', 'admin123', 'ADMIN');

-- Insert demo regular user
INSERT INTO users (name, email, password, role) VALUES 
('Regular User', 'user@example.com', 'user123', 'USER');

-- Insert sample products
INSERT INTO products (name, description, price, quantity, category, image_url) VALUES 
('Laptop', 'High performance laptop', 50000, 10, 'Electronics', 'https://via.placeholder.com/200'),
('Shirt', 'Cotton t-shirt', 500, 50, 'Clothing', 'https://via.placeholder.com/200'),
('Book', 'Programming guide', 300, 100, 'Books', 'https://via.placeholder.com/200');
```

## Testing the Backend

### Using Postman or Similar Tool

1. **Signup**
```
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123"
}
```

2. **Login**
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

3. **Get All Products**
```
GET http://localhost:8080/api/products
```

4. **Add Product (Admin only)**
```
POST http://localhost:8080/api/products
Content-Type: application/json
X-User-Id: 1

{
  "name": "Product Name",
  "description": "Product description",
  "price": 1000,
  "quantity": 50,
  "category": "Electronics",
  "imageUrl": "https://example.com/image.jpg"
}
```

## Architecture

### Layered Architecture

```
Controller Layer
    ↓
Service Layer
    ↓
Repository Layer
    ↓
Database (MySQL)
```

### Key Components

- **Controller**: Handles HTTP requests and responses
- **Service**: Business logic
- **Repository**: Database operations using Spring Data JPA
- **Entity**: JPA entity classes
- **DTO**: Data Transfer Objects for API communication
- **Config**: Application configuration (CORS, etc.)

## Important Notes

1. **Security**: For production, use:
   - Bcrypt for password hashing
   - JWT tokens for authentication
   - OAuth2 for third-party integration

2. **CORS**: Currently enabled for http://localhost:3000 (React frontend)

3. **Logging**: Check application logs in console for debugging

4. **Database**: Tables are automatically created on first run with `ddl-auto: update`

## Troubleshooting

### Port 8080 in use
```bash
# Find and kill process on port 8080
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

### Maven build issues
```bash
mvn clean install -U -X
```

### MySQL connection error
1. Check MySQL is running
2. Verify credentials in application.properties
3. Ensure database exists: `CREATE DATABASE ecommerce_db;`

## Spring Tool Suite (STS) Setup

If using STS instead of IDE plugins:

1. Import project as "Existing Maven Projects"
2. Right-click project → Maven → Update Project
3. Run as "Spring Boot App"

---

Backend is ready! Now set up the frontend.
