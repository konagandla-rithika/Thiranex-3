# Complete E-Commerce App - Quick Start Commands

## 🚀 Quick Start (Windows, macOS, Linux)

### Prerequisites Check
```bash
# Check Java version (need 11+)
java -version

# Check Maven version (need 3.6+)
mvn -version

# Check Node.js version (need 14+)
node --version
npm --version

# Check MySQL version (need 8.0+)
mysql --version
```

## ⚙️ Initial Setup (First Time Only)

### 1. Create Database
```bash
# Open MySQL command line
mysql -u root -p

# In MySQL:
CREATE DATABASE ecommerce_db;

# Optional: Load demo data (after backend is first started)
source database_setup.sql;
```

### 2. Backend Setup (Terminal 1)
```bash
# Navigate to backend
cd ecommerce-app/backend

# Install dependencies
mvn clean install

# Run backend
mvn spring-boot:run
```

Backend will start at: **http://localhost:8080**

### 3. Frontend Setup (Terminal 2)
```bash
# Navigate to frontend
cd ecommerce-app/frontend

# Install dependencies
npm install

# Start frontend
npm start
```

Frontend will open at: **http://localhost:3000**

## 🔄 Daily Development Workflow

### Start Backend (Terminal 1)
```bash
cd ecommerce-app/backend
mvn spring-boot:run
```

### Start Frontend (Terminal 2)
```bash
cd ecommerce-app/frontend
npm start
```

Both will start automatically!

## 📝 Demo Credentials

After first run or running `database_setup.sql`:

```
Admin Account:
Email: admin@example.com
Password: admin123

Regular User:
Email: user@example.com
Password: user123
```

## 🧪 Testing Endpoints

### Using Postman or Thunder Client

1. **Login**
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

2. **Get All Products**
```
GET http://localhost:8080/api/products
```

3. **Create Product (Need X-User-Id header)**
```
POST http://localhost:8080/api/products
Content-Type: application/json
X-User-Id: 1

{
  "name": "New Product",
  "description": "Product description",
  "price": 999,
  "quantity": 10,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/200"
}
```

## 📱 Application Features

### User Features
- ✅ Signup / Login
- ✅ Browse Products
- ✅ Search & Filter
- ✅ Product Details
- ✅ Shopping Cart
- ✅ Checkout
- ✅ Order History

### Admin Features
- ✅ Admin Dashboard
- ✅ Add Products
- ✅ Edit Products
- ✅ Delete Products
- ✅ Manage Orders
- ✅ Update Order Status

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 8080 is in use
# Windows:
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:8080 | xargs kill -9
```

### Frontend won't start
```bash
# Check if port 3000 is in use
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Cannot connect backend to database
```bash
# Verify MySQL is running and database exists
mysql -u root -p -e "SHOW DATABASES;"

# Should show ecommerce_db in the list
```

### Clear Maven cache
```bash
mvn clean install -U
```

### Clear npm cache
```bash
npm cache clean --force
npm install
```

## 📂 Project Structure

```
ecommerce-app/
├── backend/               # Spring Boot API
│   ├── src/
│   ├── pom.xml
│   ├── SETUP.md
│   └── SPRING_TOOL_SUITE.md
├── frontend/              # React Application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── SETUP.md
├── database_setup.sql    # Demo data script
└── README.md             # Main documentation
```

## 🔗 URLs

```
Frontend:  http://localhost:3000
Backend:   http://localhost:8080/api
Database:  localhost:3306
```

## 📊 Database Tables

- `users` - User accounts with roles
- `products` - Product catalog
- `cart_items` - Shopping cart items
- `orders` - Customer orders
- `order_items` - Products in each order

## 🛠️ Using Spring Tool Suite (STS)

```bash
# Instead of command line:
1. Import project: File → Import → Existing Maven Projects
2. Select backend folder
3. Right-click project → Run As → Spring Boot App

# Frontend still needs terminal:
cd ecommerce-app/frontend
npm start
```

## 🎯 Common Tasks

### Add a new product (via API)
```bash
POST http://localhost:8080/api/products
Headers:
  Content-Type: application/json
  X-User-Id: 1 (admin user id)

Body:
{
  "name": "Product Name",
  "description": "Description",
  "price": 999,
  "quantity": 50,
  "category": "Category Name",
  "imageUrl": "https://..."
}
```

### View user's orders
```bash
GET http://localhost:8080/api/orders/my-orders
Headers:
  X-User-Id: 2 (user id)
```

### Update order status
```bash
PUT http://localhost:8080/api/orders/1/status
Headers:
  Content-Type: application/json
  X-User-Id: 1 (admin user id)

Body:
{
  "status": "SHIPPED"
}
```

## 📚 API Documentation

All API endpoints are in the README.md under "API Endpoints" section

## 🚢 Build for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/ecommerce-app-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
# 'build' folder is ready to deploy
```

## ⚡ Performance Tips

1. **Backend**: Runs on Spring Boot (embedded Tomcat)
2. **Frontend**: React development server with hot reload
3. **Database**: MySQL with auto-create tables on first run
4. **No external services required** - everything runs locally

## 🆘 Getting Help

1. Check README.md for detailed documentation
2. Check backend/SETUP.md for backend-specific issues
3. Check frontend/SETUP.md for frontend-specific issues
4. Check browser console (F12) for frontend errors
5. Check backend console for API errors

## ✨ Next Steps

1. ✅ Run backend: `mvn spring-boot:run` (Terminal 1)
2. ✅ Run frontend: `npm start` (Terminal 2)
3. ⏭️ Login with demo credentials
4. ⏭️ Browse products
5. ⏭️ Add to cart
6. ⏭️ Checkout and place order
7. ⏭️ Admin: Manage products and orders

---

**Happy Coding!** 🎉

Questions? Check the detailed README.md in the project root.
