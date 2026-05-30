# 🚀 Step-by-Step Execution Guide

Follow these steps to run the complete e-commerce application on your local machine.

---

## ✅ Step 1: Verify Prerequisites (5 minutes)

### Check Java Installation
```bash
java -version
# Expected: java version "11" or higher
# If not installed: Download from https://www.oracle.com/java/technologies/javase-jdk11-downloads.html
```

### Check Maven Installation
```bash
mvn -version
# Expected: Apache Maven 3.6+
# If not installed: Download from https://maven.apache.org/
```

### Check Node.js Installation
```bash
node --version
npm --version
# Expected: Node 14+, npm 6+
# If not installed: Download from https://nodejs.org/
```

### Check MySQL Installation
```bash
mysql --version
# Expected: mysql Ver 8.0+
# If not installed: Download from https://www.mysql.com/downloads/
```

---

## ✅ Step 2: Database Setup (5 minutes)

### Open MySQL
```bash
# Windows/macOS/Linux
mysql -u root -p
# Enter password: Root
```

### Create Database
```sql
CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit
```

---

## ✅ Step 3: Backend Setup & Launch (10 minutes)

### Navigate to Backend
```bash
cd ecommerce-app/backend
```

### Install Dependencies (First time only)
```bash
mvn clean install
# This will download all dependencies (may take 2-5 minutes)
```

### Start Backend Server
```bash
mvn spring-boot:run
```

### Verify Backend is Running
- **Look for this message in console:**
  ```
  Tomcat started on port(s): 8080 (http)
  ```

- **Open browser:** http://localhost:8080
  - Should see Spring Boot welcome page or blank page (expected)

### Keep this terminal open! Don't close it.

---

## ✅ Step 4: Frontend Setup & Launch (10 minutes)

### Open New Terminal Window
```bash
# Don't close the backend terminal!
# Open a NEW terminal/command prompt
```

### Navigate to Frontend
```bash
cd ecommerce-app/frontend
```

### Install Dependencies (First time only)
```bash
npm install
# This will download all dependencies (may take 2-5 minutes)
```

### Start Frontend Server
```bash
npm start
```

### Frontend will automatically open in browser
- **If it doesn't open, manually open:** http://localhost:3000
- **You should see:** E-Commerce App home page with product catalog

### Keep this terminal open! Don't close it.

---

## ✅ Step 5: Load Demo Data (Optional but Recommended)

### Open MySQL
```bash
mysql -u root -p ecommerce_db
# Enter password: Root
```

### Load demo data
```bash
# Copy and paste the contents from: database_setup.sql
# Or run: source /path/to/database_setup.sql

# Insert demo users
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@example.com', 'admin123', 'ADMIN'),
('John Doe', 'user@example.com', 'user123', 'USER');

# Insert sample products (copy from database_setup.sql)
# ... (many INSERT statements for products)
```

### Verify data
```bash
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM products;
exit
```

---

## ✅ Step 6: Test the Application

### Login with Admin Account
1. Go to http://localhost:3000
2. Click "Login"
3. Enter:
   - **Email:** admin@example.com
   - **Password:** admin123
4. Click "Login"
5. You should see:
   - "Welcome, Admin User" in navbar
   - Admin menu in navbar with "Admin", "Dashboard", etc.

### Explore Admin Features
1. Click "Admin" → "Dashboard"
2. See dashboard with:
   - Total Products
   - Total Orders
   - Total Revenue
3. Click "Add Product" and add a new product
4. Click "Manage Products" to see all products
5. Click "Manage Orders" (no orders yet)

### Logout and Test User Account
1. Click logout
2. Click "Login"
3. Enter:
   - **Email:** user@example.com
   - **Password:** user123
4. Click "Login"
5. You should see:
   - "Welcome, John Doe" in navbar
   - User can see products but NO admin menu

### Test Shopping Flow
1. Click on a product to view details
2. Select quantity and click "Add to Cart"
3. Go to Cart (click "Cart" in navbar)
4. Review items
5. Click "Proceed to Checkout"
6. Enter shipping info (doesn't validate, just for demo)
7. Click "Place Order"
8. Go to "My Orders" to see your order
9. Order status shows "PLACED"

### Test Admin Order Management
1. Login as admin
2. Go to "Admin" → "Manage Orders"
3. See the order you just placed
4. Change status from "PLACED" to "SHIPPED"
5. Verify status updated

---

## ✅ Step 7: Test API Endpoints (Optional)

### Using Postman or Thunder Client Extension

### Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Get All Products
```
GET http://localhost:8080/api/products
```

### Search Products
```
GET http://localhost:8080/api/products/search?query=laptop
```

### Create Product (Admin only)
```
POST http://localhost:8080/api/products
Content-Type: application/json
X-User-Id: 1

{
  "name": "Test Product",
  "description": "Test description",
  "price": 999,
  "quantity": 50,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/200"
}
```

---

## ✅ Step 8: Troubleshooting

### Backend won't start
```bash
# Error: Port 8080 already in use
# Solution: Kill the process on port 8080

# Windows:
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:8080 | xargs kill -9

# Then try again:
mvn spring-boot:run
```

### Frontend won't start
```bash
# Error: Port 3000 already in use
# Solution: Kill the process on port 3000

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Then try again:
npm start
```

### Cannot connect to database
```bash
# Error: JDBC Connection refused
# Solution: Start MySQL server

# Windows:
net start MySQL80

# macOS (using Homebrew):
brew services start mysql

# Linux:
sudo systemctl start mysql

# Verify it's running:
mysql -u root -p
```

### Dependencies not installing
```bash
# Backend dependencies issue:
mvn clean install -U

# Frontend dependencies issue:
npm cache clean --force
npm install
```

### Blank page or errors in browser
```bash
# Check browser console (F12 → Console tab)
# Look for error messages
# Common issues:
# 1. Backend not running → Start backend with: mvn spring-boot:run
# 2. Wrong URL → Check if http://localhost:3000 (frontend) and http://localhost:8080/api (backend)
# 3. Database issue → Check MySQL is running
```

---

## ✅ Step 9: Daily Development Workflow

### Day 1 - First Time Setup
```bash
# Terminal 1
cd ecommerce-app/backend
mvn spring-boot:run

# Terminal 2 (in new window)
cd ecommerce-app/frontend
npm install
npm start
```

### Day 2+ - Just Run It
```bash
# Terminal 1
cd ecommerce-app/backend
mvn spring-boot:run

# Terminal 2 (in new window)
cd ecommerce-app/frontend
npm start
```

That's it! Both will start automatically.

---

## ✅ Step 10: Making Changes

### Modifying Backend
1. Edit Java files in `backend/src/main/java/com/ecommerce/`
2. Save the file
3. Spring Boot automatically recompiles (Hot Reload)
4. Refresh browser or make API call to see changes

### Modifying Frontend
1. Edit JavaScript/CSS files in `frontend/src/`
2. Save the file
3. React automatically recompiles
4. Browser automatically refreshes with changes

### Modifying Database Schema
1. Edit entities in `backend/src/main/java/com/ecommerce/entity/`
2. Spring Boot will automatically update database (ddl-auto: update)
3. Database migrates automatically on next run

---

## 📱 Application Overview

### Architecture
```
Frontend (React)          Backend (Spring Boot)      Database (MySQL)
http://localhost:3000 ←→  http://localhost:8080  ←→  localhost:3306
```

### Main Pages (User)
1. **Home** - Browse products
2. **Product Details** - View product info
3. **Cart** - Manage shopping cart
4. **Checkout** - Place order
5. **My Orders** - View order history

### Main Pages (Admin)
1. **Dashboard** - View statistics
2. **Add Product** - Create new product
3. **Manage Products** - Edit/delete products
4. **Manage Orders** - Update order status

### API Categories
- **Authentication** (2 endpoints)
- **Products** (7 endpoints)
- **Cart** (5 endpoints)
- **Orders** (4 endpoints)

---

## 🎓 Learning Resources

### Understanding the Code

**Backend:**
- `controller/` - Handles HTTP requests
- `service/` - Business logic
- `repository/` - Database access
- `entity/` - Database tables

**Frontend:**
- `pages/` - Full page components
- `components/` - Reusable components
- `utils/api.js` - API calls
- `styles/` - CSS styling

### Extending the App

**Add New Feature:**
1. Create backend endpoint (controller method)
2. Create frontend page (React component)
3. Call API from frontend (using axios)
4. Test with Postman/browser

**Add New Product Field:**
1. Update `Product.java` entity
2. Update `ProductDTO.java`
3. Add form field in React
4. Database updates automatically

---

## ✨ What You Have Now

✅ Complete e-commerce platform
✅ User registration and login
✅ Product catalog with search/filter
✅ Shopping cart functionality
✅ Order checkout process
✅ Order history tracking
✅ Admin dashboard
✅ Product management
✅ Order management
✅ MySQL database with 5 tables
✅ 18 REST API endpoints
✅ Fully responsive design
✅ Demo data included
✅ Comprehensive documentation

---

## 🚀 Next Steps

1. **Run the application** following steps above
2. **Explore all features** using demo credentials
3. **Review the code** to understand architecture
4. **Make small changes** to practice customization
5. **Add new features** to extend functionality
6. **Deploy to production** when ready

---

## 📞 Need Help?

### Documentation Files
- **README.md** - Comprehensive guide
- **QUICK_START.md** - Quick reference
- **IMPLEMENTATION_GUIDE.md** - Architecture details
- **backend/SETUP.md** - Backend details
- **frontend/SETUP.md** - Frontend details

### Common Issues
- Check Troubleshooting section above
- Verify all prerequisites are installed
- Ensure MySQL is running
- Check both terminals are still running

---

## 🎉 Congratulations!

You now have a complete, working e-commerce application!

Start with Step 1 and follow through. If you get stuck, 
check the Troubleshooting section or documentation files.

**Happy Coding!** 🚀

---

**Estimated Total Time:**
- Prerequisites Check: 5 minutes
- Database Setup: 5 minutes
- Backend Setup: 10 minutes
- Frontend Setup: 10 minutes
- Testing: 10 minutes
- **Total: ~40 minutes for first-time setup**

**Future Launches:**
- Backend start: 30 seconds
- Frontend start: 20 seconds
- **Total: ~50 seconds**
