# E-Commerce Web Application

A complete full-stack e-commerce application built with React (Frontend), Spring Boot (Backend), and MySQL (Database).

## Project Structure

```
ecommerce-app/
├── frontend/          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── backend/           # Spring Boot backend
    ├── src/main/java/com/ecommerce/
    │   ├── controller/
    │   ├── service/
    │   ├── repository/
    │   ├── entity/
    │   ├── dto/
    │   ├── config/
    │   └── EcommerceApplication.java
    ├── src/main/resources/
    │   └── application.properties
    └── pom.xml
```

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Spring Boot 2.7.14, Spring Data JPA, Spring Web
- **Database**: MySQL 8.0
- **Java Version**: 11

## Prerequisites

Before running the application, ensure you have the following installed:

- **Java 11 or higher** - Download from [oracle.com](https://www.oracle.com/java/technologies/javase-jdk11-downloads.html)
- **Maven 3.6+** - Download from [maven.apache.org](https://maven.apache.org/download.cgi)
- **MySQL 8.0+** - Download from [mysql.com](https://www.mysql.com/downloads/)
- **Node.js 14+** - Download from [nodejs.org](https://nodejs.org/)

## Setup Instructions

### 1. Database Setup

1. Open MySQL Command Line Client or MySQL Workbench
2. Run the following commands:

```sql
-- Create database
CREATE DATABASE ecommerce_db;

-- Create admin user
CREATE USER 'admin'@'localhost' IDENTIFIED BY 'admin123';

-- Create regular user
CREATE USER 'user'@'localhost' IDENTIFIED BY 'user123';

-- You can test the app with these demo credentials
```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```
   cd ecommerce-app/backend
   ```

2. Install dependencies:
   ```
   mvn clean install
   ```

3. Build the project:
   ```
   mvn clean package
   ```

4. Run the application:
   ```
   mvn spring-boot:run
   ```
   
   OR
   
   ```
   java -jar target/ecommerce-app-1.0.0.jar
   ```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd ecommerce-app/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

The frontend will open in your browser at `http://localhost:3000`

## Demo Credentials

### Admin Account
- **Email**: admin@example.com
- **Password**: admin123
- **Role**: ADMIN

### User Account
- **Email**: user@example.com
- **Password**: user123
- **Role**: USER

**Note**: To create these demo users, you need to sign up through the frontend first with these credentials, or manually insert them into the database.

## API Endpoints

### Authentication
```
POST /api/auth/signup       - User registration
POST /api/auth/login        - User login
```

### Products
```
GET /api/products           - Get all products
GET /api/products/{id}      - Get product by ID
GET /api/products/category/{category}  - Get products by category
GET /api/products/search?query=...      - Search products
POST /api/products          - Create product (ADMIN only)
PUT /api/products/{id}      - Update product (ADMIN only)
DELETE /api/products/{id}   - Delete product (ADMIN only)
```

### Cart
```
POST /api/cart/add          - Add item to cart
GET /api/cart               - Get cart items
PUT /api/cart/{id}          - Update cart item quantity
DELETE /api/cart/{id}       - Remove item from cart
DELETE /api/cart/clear      - Clear entire cart
```

### Orders
```
POST /api/orders/checkout   - Create order from cart
GET /api/orders/my-orders   - Get user's orders
GET /api/orders             - Get all orders (ADMIN only)
PUT /api/orders/{id}/status - Update order status (ADMIN only)
```

## User Features

1. **User Registration & Login**
   - Create account with email and password
   - Login with credentials
   - Session stored in localStorage

2. **Product Catalog**
   - View all products
   - Search products by name
   - Filter products by category
   - View detailed product information

3. **Shopping Cart**
   - Add products to cart
   - Adjust quantity
   - Remove items from cart
   - Clear entire cart
   - Real-time cart updates

4. **Checkout & Orders**
   - Proceed to checkout
   - Review order summary
   - Place order
   - View order history
   - Track order status

### Admin Features

1. **Dashboard**
   - View total products
   - View total orders
   - View total revenue

2. **Product Management**
   - Add new products
   - Update existing products
   - Delete products
   - View all products

3. **Order Management**
   - View all orders
   - Update order status
   - Track order history

## Responsive Design

The application is fully responsive and works on:
- Desktop (1024px and above)
- Tablet (768px to 1023px)
- Mobile (below 768px)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL
);
```

### Products Table
```sql
CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DOUBLE NOT NULL,
  quantity INT NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url VARCHAR(255)
);
```

### Cart Items Table
```sql
CREATE TABLE cart_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  total_amount DOUBLE NOT NULL,
  status VARCHAR(50) NOT NULL,
  order_date DATETIME NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  price DOUBLE NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

## Troubleshooting

### Backend Issues

**Port 8080 already in use:**
```
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8080 | xargs kill -9
```

**MySQL Connection Error:**
- Ensure MySQL is running
- Check credentials in `application.properties`
- Verify database exists: `ecommerce_db`

**Dependencies not installing:**
```
mvn clean install -U
```

### Frontend Issues

**Port 3000 already in use:**
```
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

**Dependencies not installing:**
```
npm cache clean --force
npm install
```

**CORS errors:**
- Ensure backend is running on http://localhost:8080
- Check CORS configuration in `CorsConfig.java`

## API Testing

You can test the APIs using:
- **Postman** - [Download](https://www.postman.com/downloads/)
- **Talend API Tester** - Chrome Extension
- **Thunder Client** - VS Code Extension

### Example Request (Login)
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

## Future Enhancements

- [ ] JWT Token-based Authentication
- [ ] Email notifications
- [ ] Payment Gateway Integration
- [ ] Product ratings and reviews
- [ ] Wishlist feature
- [ ] Order tracking with real-time updates
- [ ] Admin analytics dashboard
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Two-factor authentication

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please check the troubleshooting section or open an issue.

---

**Happy Coding!** 🎉
