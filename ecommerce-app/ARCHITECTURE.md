# 📊 Architecture & Visual Documentation

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                     E-COMMERCE APPLICATION                         │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────┐
│   BROWSER/CLIENT     │
│  http://localhost:3  │
│  000 (React App)     │
└──────────────┬───────┘
               │ HTTP Requests/Responses (JSON)
               │ CORS Enabled
               ▼
┌──────────────────────────────────────────────────────┐
│          FRONTEND (React - Port 3000)                │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌────────────┐  ┌─────────────┐  ┌──────────────┐ │
│  │   Login    │  │   Signup    │  │    Home      │ │
│  │   Signup   │  │             │  │  (Catalog)   │ │
│  └────────────┘  └─────────────┘  └──────────────┘ │
│                                                      │
│  ┌────────────┐  ┌─────────────┐  ┌──────────────┐ │
│  │  Cart      │  │  Checkout   │  │   Orders     │ │
│  │            │  │             │  │              │ │
│  └────────────┘  └─────────────┘  └──────────────┘ │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │          Admin Pages (Dashboard,             │   │
│  │       Add/Manage Products, Manage Orders)    │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  [API Module (Axios)] ◄── All API Calls            │
│  [Navbar Component] ◄── Navigation                 │
└──────────────┬───────────────────────────────────────┘
               │ API Calls to http://localhost:8080/api
               │ Include X-User-Id Header
               ▼
┌──────────────────────────────────────────────────────┐
│        BACKEND (Spring Boot - Port 8080)            │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌────────────────┐  ┌────────────────┐             │
│  │  Controllers   │  │    Services    │             │
│  │  (HTTP Layer)  │  │(Business Logic)│             │
│  │                │  │                │             │
│  │• AuthController│  │• UserService   │             │
│  │• Product       │  │• Product       │             │
│  │• Cart          │  │  Service       │             │
│  │• Order         │  │• CartService   │             │
│  │                │  │• OrderService  │             │
│  └────────────────┘  └────────────────┘             │
│          │                   │                       │
│          └───────┬───────────┘                       │
│                  ▼                                   │
│  ┌────────────────────────────────────┐             │
│  │      Repositories (Data Access)    │             │
│  │                                    │             │
│  │ • UserRepository                   │             │
│  │ • ProductRepository                │             │
│  │ • CartItemRepository               │             │
│  │ • OrderRepository                  │             │
│  │ • OrderItemRepository              │             │
│  └────────────────┬───────────────────┘             │
│                   │                                 │
│                   ▼                                 │
│  ┌────────────────────────────────────┐             │
│  │  Entities (JPA Models)             │             │
│  │                                    │             │
│  │ • User         • CartItem          │             │
│  │ • Product      • Order             │             │
│  │ • OrderItem                        │             │
│  └────────────────┬───────────────────┘             │
│                   │ JDBC Connections                │
└───────────────────┼────────────────────────────────┘
                    │ SQL Queries
                    ▼
         ┌──────────────────────┐
         │   MySQL Database     │
         │  (localhost:3306)    │
         ├──────────────────────┤
         │ • ecommerce_db       │
         │   - users            │
         │   - products         │
         │   - cart_items       │
         │   - orders           │
         │   - order_items      │
         └──────────────────────┘
```

---

## Data Flow Diagram - User Journey

```
┌─────────────────────────────────────────────────────────────────────┐
│                      USER JOURNEY FLOW                              │
└─────────────────────────────────────────────────────────────────────┘

VISITOR (No Account)
│
├─► Homepage (View Products)
│
└─► Login or Signup
    │
    ├─► Signup Flow:
    │   ├─ Enter name, email, password
    │   ├─ POST /api/auth/signup
    │   ├─ User created with role='USER'
    │   └─ Auto-login & redirect to home
    │
    └─► Login Flow:
        ├─ Enter email, password
        ├─ POST /api/auth/login
        ├─ Validate credentials
        ├─ Store user in localStorage
        └─ Redirect to home

LOGGED-IN USER
│
├─► Browse Home (GET /api/products)
│   ├─ Search products (GET /api/products/search?query=...)
│   └─ Filter by category (GET /api/products/category/...)
│
├─► View Product Details (GET /api/products/{id})
│
├─► Add to Cart
│   ├─ POST /api/cart/add
│   ├─ {product_id, quantity, user_id}
│   └─ CartItem created/updated
│
├─► View Cart (GET /api/cart)
│   ├─ Display all cart items
│   ├─ Show subtotal, shipping, tax, total
│   └─ Allow quantity updates (PUT /api/cart/{id})
│
├─► Checkout
│   ├─ Enter shipping info
│   ├─ Select payment method
│   ├─ POST /api/orders/checkout
│   │   └─ Create Order with total_amount
│   │   └─ Create OrderItem for each product
│   │   └─ Clear cart
│   └─ Redirect to My Orders
│
├─► View My Orders (GET /api/orders/my-orders)
│   ├─ Display user's orders
│   ├─ Show order status (PLACED/SHIPPED/DELIVERED/CANCELLED)
│   └─ Show order items and date
│
└─► Logout
    └─ Clear localStorage
    └─ Redirect to login

ADMIN USER (role='ADMIN')
│
├─► All User Features +
│
├─► Admin Dashboard
│   ├─ Total products count
│   ├─ Total orders count
│   └─ Total revenue sum
│
├─► Add Product
│   ├─ Fill form (name, price, quantity, etc.)
│   ├─ POST /api/products (with X-User-Id: admin_id)
│   └─ Product created
│
├─► Manage Products
│   ├─ GET /api/products (show all)
│   ├─ Edit: PUT /api/products/{id}
│   └─ Delete: DELETE /api/products/{id}
│
├─► Manage Orders
│   ├─ GET /api/orders (all orders)
│   ├─ Update status: PUT /api/orders/{id}/status
│   └─ Change from PLACED → SHIPPED → DELIVERED
│
└─► Logout
```

---

## Database Schema

```
┌─────────────────────────────────────────────────────────────────────┐
│                    MYSQL DATABASE SCHEMA                           │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────┐
│      USERS           │
├──────────────────────┤
│ PK  id               │◄──┐
│     name (VARCHAR)   │   │
│     email (VARCHAR)  │   │
│     password (VARCHAR)   │
│     role (VARCHAR)   │   │  (ADMIN or USER)
└──────────────────────┘   │
                           │
                    ┌──────┴──────┐
                    │             │
    ┌───────────────▼──┐  ┌──────▼──────────────┐
    │  CART_ITEMS      │  │    ORDERS          │
    ├──────────────────┤  ├────────────────────┤
    │ PK id            │  │ PK id              │
    │ FK user_id ──────┘  │ FK user_id ─────────┘
    │ FK product_id ───┐  │    total_amount     │
    │    quantity      │  │    status           │
    └──────────────────┘  │    order_date       │
                          └──────┬──────────────┘
                                 │
                    ┌────────────┘
                    │
    ┌───────────────▼────────────┐
    │     PRODUCTS               │
    ├────────────────────────────┤
    │ PK id                      │◄─────┐
    │    name (VARCHAR)          │      │
    │    description (TEXT)      │      │
    │    price (DOUBLE)          │      │
    │    quantity (INT)          │      │
    │    category (VARCHAR)      │      │
    │    imageUrl (VARCHAR)      │      │
    └────────────────────────────┘      │
                                        │
                                  ┌─────┴──────────────┐
                                  │                    │
                    ┌─────────────▼──────┐   ┌───────────────┐
                    │  ORDER_ITEMS       │   │   PRODUCTS    │
                    ├────────────────────┤   └───────────────┘
                    │ PK id              │
                    │ FK order_id ───────┘
                    │ FK product_id
                    │    quantity
                    │    price (snapshot)
                    └────────────────────┘

Table Relationships:
━━━━━━━━━━━━━━━━━━━━
users (1) ──→ (Many) cart_items
users (1) ──→ (Many) orders
products (1) ──→ (Many) cart_items
products (1) ──→ (Many) order_items
orders (1) ──→ (Many) order_items
```

---

## API Endpoint Map

```
┌─────────────────────────────────────────────────────────────────────┐
│                     REST API ENDPOINTS                             │
└─────────────────────────────────────────────────────────────────────┘

AUTHENTICATION (Public)
━━━━━━━━━━━━━━━━━━━━━━━━
POST   /api/auth/signup
       Request: {name, email, password}
       Response: {id, name, email, role}
       
POST   /api/auth/login
       Request: {email, password}
       Response: {id, name, email, role}

PRODUCTS (Public Read, Admin Write)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GET    /api/products
       Response: [{id, name, price, quantity, category}...]
       
GET    /api/products/{id}
       Response: {id, name, description, price, quantity, category, imageUrl}
       
GET    /api/products/search?query=laptop
       Response: [{matching products}]
       
GET    /api/products/category/Electronics
       Response: [{products in category}]
       
POST   /api/products                    [ADMIN ONLY]
       Headers: X-User-Id: <admin_id>
       Request: {name, description, price, quantity, category, imageUrl}
       Response: {created product}
       
PUT    /api/products/{id}               [ADMIN ONLY]
       Headers: X-User-Id: <admin_id>
       Request: {updated fields}
       Response: {updated product}
       
DELETE /api/products/{id}               [ADMIN ONLY]
       Headers: X-User-Id: <admin_id>
       Response: {message: "Product deleted"}

CART (User Operations)
━━━━━━━━━━━━━━━━━━━━━
POST   /api/cart/add
       Headers: X-User-Id: <user_id>
       Request: {product_id, quantity}
       Response: {cartItem}
       
GET    /api/cart
       Headers: X-User-Id: <user_id>
       Response: [{id, product, quantity, user}...]
       
PUT    /api/cart/{id}
       Headers: X-User-Id: <user_id>
       Request: {quantity}
       Response: {updated cartItem}
       
DELETE /api/cart/{id}
       Headers: X-User-Id: <user_id>
       Response: {message: "Removed from cart"}
       
DELETE /api/cart/clear
       Headers: X-User-Id: <user_id>
       Response: {message: "Cart cleared"}

ORDERS (User & Admin)
━━━━━━━━━━━━━━━━━━━━
POST   /api/orders/checkout
       Headers: X-User-Id: <user_id>
       Request: {empty} (uses cart items)
       Response: {order}
       └─ Moves cart items to order
       └─ Sets status: "PLACED"
       └─ Clears cart
       
GET    /api/orders/my-orders
       Headers: X-User-Id: <user_id>
       Response: [{orders for this user}]
       
GET    /api/orders                      [ADMIN ONLY]
       Headers: X-User-Id: <admin_id>
       Response: [{all orders}]
       
PUT    /api/orders/{id}/status          [ADMIN ONLY]
       Headers: X-User-Id: <admin_id>
       Request: {status: "SHIPPED"} or "DELIVERED" or "CANCELLED"
       Response: {updated order}

Authentication Header Required:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
For all protected endpoints, include:
X-User-Id: <user_id>

Example:
POST /api/cart/add
X-User-Id: 1
Content-Type: application/json

{
  "product_id": 5,
  "quantity": 2
}
```

---

## Component Hierarchy

```
┌─────────────────────────────────────────────────────────────────────┐
│                    REACT COMPONENT TREE                            │
└─────────────────────────────────────────────────────────────────────┘

App.js (Root)
│
├─► Router
│
├─► Navbar (Navigation, Login/Logout)
│   └─ User info display
│   └─ Admin dropdown (if admin)
│
└─► Routes
    │
    ├─► Public Routes
    │   ├─ / (Home)
    │   │  └─ Product list with search/filter
    │   │  └─ Product Grid
    │   │
    │   ├─ /login (Login)
    │   │  └─ Email & password form
    │   │  └─ Signup link
    │   │
    │   ├─ /signup (Signup)
    │   │  └─ Registration form
    │   │  └─ Login link
    │   │
    │   └─ /product/:id (ProductDetails)
    │      └─ Product info display
    │      └─ Quantity selector
    │      └─ Add to cart button
    │
    ├─► Protected Routes (User)
    │   ├─ /cart (Cart)
    │   │  └─ Cart items table
    │   │  └─ Price calculations
    │   │  └─ Quantity controls
    │   │  └─ Checkout button
    │   │
    │   ├─ /checkout (Checkout)
    │   │  └─ Shipping form
    │   │  └─ Order summary
    │   │  └─ Payment method selection
    │   │
    │   └─ /my-orders (MyOrders)
    │      └─ Order cards
    │      └─ Order details
    │      └─ Order status
    │
    └─► Protected Routes (Admin)
        ├─ /admin (AdminDashboard)
        │  └─ Stats cards
        │  └─ Action buttons
        │
        ├─ /admin/add-product (AddProduct)
        │  └─ Product form
        │  └─ File upload (imageUrl)
        │
        ├─ /admin/manage-products (ManageProducts)
        │  └─ Products table
        │  └─ Edit/Delete actions
        │  └─ Search/filter
        │
        └─ /admin/manage-orders (ManageOrders)
           └─ Orders table
           └─ Status dropdown
           └─ Order details
```

---

## Request/Response Flow Example

```
┌─────────────────────────────────────────────────────────────────────┐
│            EXAMPLE: Add Product to Cart Flow                       │
└─────────────────────────────────────────────────────────────────────┘

STEP 1: User clicks "Add to Cart" button
┌──────────────────────────────────────────────────────┐
│ ProductDetails.js                                    │
│ ├─ State: {product, quantity, ...}                   │
│ └─ onClick: handleAddToCart()                        │
└───────────────────┬──────────────────────────────────┘
                    │
                    ▼
STEP 2: Frontend calls API
┌──────────────────────────────────────────────────────┐
│ api.js (addToCart function)                         │
│ ├─ URL: /api/cart/add                               │
│ ├─ Method: POST                                     │
│ ├─ Headers: X-User-Id: 2                            │
│ └─ Data: {product_id: 5, quantity: 2}               │
└───────────────────┬──────────────────────────────────┘
                    │
        ┌───────────▼───────────┐
        │  HTTP Request         │
        │ (JSON over HTTP)      │
        └───────────┬───────────┘
                    │
                    ▼
STEP 3: Backend receives request
┌──────────────────────────────────────────────────────┐
│ CartController.java                                 │
│ @PostMapping("/add")                               │
│ ├─ Get X-User-Id from header: user_id = 2         │
│ ├─ Parse request body: product_id=5, qty=2        │
│ └─ Call cartService.addToCart(...)                │
└───────────────────┬──────────────────────────────────┘
                    │
                    ▼
STEP 4: Service processes business logic
┌──────────────────────────────────────────────────────┐
│ CartService.java (addToCart method)                │
│ ├─ Check if product exists                         │
│ ├─ Check stock quantity >= requested               │
│ ├─ Query: find existing CartItem for user+product  │
│ │  └─ If found: update quantity                    │
│ │  └─ If not found: create new CartItem            │
│ └─ Return CartItem                                 │
└───────────────────┬──────────────────────────────────┘
                    │
                    ▼
STEP 5: Repository saves to database
┌──────────────────────────────────────────────────────┐
│ CartItemRepository.java                            │
│ └─ spring.jpa.save(cartItem)                       │
│    └─ Generates SQL:                               │
│       UPDATE cart_items SET quantity=4             │
│       WHERE user_id=2 AND product_id=5             │
│       OR                                           │
│       INSERT INTO cart_items                       │
│       (user_id, product_id, quantity)              │
│       VALUES (2, 5, 2)                             │
└───────────────────┬──────────────────────────────────┘
                    │
                    ▼
STEP 6: Database executes SQL
┌──────────────────────────────────────────────────────┐
│ MySQL (ecommerce_db)                               │
│ ├─ cart_items table updated                        │
│ └─ New row or updated row committed                │
└───────────────────┬──────────────────────────────────┘
                    │
                    ▼
STEP 7: Response travels back
┌──────────────────────────────────────────────────────┐
│ Response (JSON)                                     │
│ {                                                   │
│   "id": 10,                                         │
│   "product": {"id": 5, "name": "Laptop", ...},    │
│   "quantity": 2,                                    │
│   "user": {"id": 2, "name": "John", ...}          │
│ }                                                   │
└───────────────────┬──────────────────────────────────┘
                    │
        ┌───────────▼───────────┐
        │  HTTP Response        │
        │ (200 OK)              │
        └───────────┬───────────┘
                    │
                    ▼
STEP 8: Frontend displays success
┌──────────────────────────────────────────────────────┐
│ ProductDetails.js                                    │
│ ├─ axios response received                          │
│ ├─ Show "Added to cart!" message                    │
│ ├─ Navigate to /cart                               │
│ └─ Cart.js fetches updated cart                     │
└──────────────────────────────────────────────────────┘
```

---

## Authentication & Security Model

```
┌─────────────────────────────────────────────────────────────────────┐
│               AUTHENTICATION & AUTHORIZATION FLOW                  │
└─────────────────────────────────────────────────────────────────────┘

SIGNUP FLOW:
┌──────────────────────────────────────────────────────┐
│ 1. User enters: name, email, password                │
│ 2. Frontend: POST /api/auth/signup                   │
│ 3. Backend: UserService.signup()                     │
│    ├─ Check email not already registered            │
│    ├─ Create new User entity                        │
│    ├─ Set role = "USER" (always)                    │
│    └─ Save to database                              │
│ 4. Response: {id, name, email, role}               │
│ 5. Frontend: Store in localStorage                  │
│ 6. Frontend: Navigate to home                       │
└──────────────────────────────────────────────────────┘

LOGIN FLOW:
┌──────────────────────────────────────────────────────┐
│ 1. User enters: email, password                      │
│ 2. Frontend: POST /api/auth/login                    │
│ 3. Backend: UserService.login(email, password)      │
│    ├─ Query user by email                           │
│    ├─ Compare password (plain text - not bcrypt)    │
│    ├─ If match: return User                         │
│    └─ If no match: throw exception                  │
│ 4. Response: {id, name, email, role}               │
│ 5. Frontend: Store in localStorage                  │
│ 6. Frontend: Navigate to home                       │
└──────────────────────────────────────────────────────┘

PROTECTED API REQUESTS:
┌──────────────────────────────────────────────────────┐
│ 1. Frontend needs to make authenticated API call    │
│ 2. Get user from localStorage: user = {...}         │
│ 3. Create request header: X-User-Id: user.id        │
│ 4. Send API request with header                     │
│ 5. Backend receives request                         │
│ 6. Controller extracts X-User-Id                    │
│ 7. Controller passes user_id to service             │
│ 8. Service processes with user context              │
│ 9. Response returned                                │
└──────────────────────────────────────────────────────┘

ROLE-BASED ACCESS CONTROL:
┌──────────────────────────────────────────────────────┐
│ Admin-Only Endpoints:                               │
│ POST /api/products (X-User-Id must have role=ADMIN) │
│ PUT /api/products/{id} (Admin check)                │
│ DELETE /api/products/{id} (Admin check)             │
│ GET /api/orders (Admin check)                       │
│ PUT /api/orders/{id}/status (Admin check)           │
│                                                      │
│ Implementation:                                      │
│ - Get user via X-User-Id from header                │
│ - Check if user.role == "ADMIN"                     │
│ - If yes: process request                           │
│ - If no: return 403 Forbidden                       │
└──────────────────────────────────────────────────────┘

SECURITY NOTES:
┌──────────────────────────────────────────────────────┐
│ Current Implementation:                              │
│ ✓ Simple password matching                          │
│ ✓ X-User-Id header for authentication              │
│ ✓ Role-based access control                        │
│ ✓ localStorage for session (browser)                │
│                                                      │
│ Future Improvements:                                │
│ □ Use bcrypt for password hashing                  │
│ □ Implement JWT tokens                             │
│ □ Add HTTPS                                        │
│ □ Add rate limiting                                │
│ □ Add input validation                             │
│ □ Add CSRF protection                              │
│ □ Add SQL injection protection (JPA handles this)  │
└──────────────────────────────────────────────────────┘
```

---

## Directory Structure

```
ecommerce-app/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/ecommerce/
│   │   │   │   ├── controller/
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── ProductController.java
│   │   │   │   │   ├── CartController.java
│   │   │   │   │   └── OrderController.java
│   │   │   │   ├── service/
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   ├── ProductService.java
│   │   │   │   │   ├── CartService.java
│   │   │   │   │   └── OrderService.java
│   │   │   │   ├── repository/
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── ProductRepository.java
│   │   │   │   │   ├── CartItemRepository.java
│   │   │   │   │   ├── OrderRepository.java
│   │   │   │   │   └── OrderItemRepository.java
│   │   │   │   ├── entity/
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── Product.java
│   │   │   │   │   ├── CartItem.java
│   │   │   │   │   ├── Order.java
│   │   │   │   │   └── OrderItem.java
│   │   │   │   ├── dto/
│   │   │   │   │   ├── AuthRequest.java
│   │   │   │   │   ├── SignupRequest.java
│   │   │   │   │   ├── AuthResponse.java
│   │   │   │   │   ├── ProductDTO.java
│   │   │   │   │   ├── CartItemDTO.java
│   │   │   │   │   ├── OrderDTO.java
│   │   │   │   │   └── OrderItemDTO.java
│   │   │   │   ├── config/
│   │   │   │   │   └── CorsConfig.java
│   │   │   │   └── EcommerceApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── target/                          (Generated, ignore)
│   ├── pom.xml
│   ├── SETUP.md
│   └── SPRING_TOOL_SUITE.md
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Home.js
│   │   │   ├── ProductDetails.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── MyOrders.js
│   │   │   ├── AdminDashboard.js
│   │   │   ├── AddProduct.js
│   │   │   ├── ManageProducts.js
│   │   │   └── ManageOrders.js
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── Navbar.css
│   │   │   ├── Auth.css
│   │   │   ├── Home.css
│   │   │   ├── ProductDetails.css
│   │   │   ├── Cart.css
│   │   │   ├── Checkout.css
│   │   │   ├── MyOrders.css
│   │   │   └── Admin.css
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── SETUP.md
│   └── build/                           (Generated, ignore)
│
├── README.md
├── QUICK_START.md
├── IMPLEMENTATION_GUIDE.md
├── EXECUTION_GUIDE.md
├── FILES_CREATED.md
├── ARCHITECTURE.md                      (This file)
├── database_setup.sql
└── .gitignore
```

---

## Performance Considerations

```
┌─────────────────────────────────────────────────────────────────────┐
│              PERFORMANCE & OPTIMIZATION NOTES                      │
└─────────────────────────────────────────────────────────────────────┘

Frontend Optimization:
━━━━━━━━━━━━━━━━━━━
├─ React code splitting (lazy loading pages)
├─ Image optimization (use CDN or optimization)
├─ CSS minification (production build)
├─ Caching (localStorage for user data)
├─ Pagination (for large product lists)
└─ Debouncing search queries

Backend Optimization:
━━━━━━━━━━━━━━━━━━━
├─ Database indexing (email, category)
├─ Query optimization (use JPA projections)
├─ Caching (Spring Cache for products)
├─ Connection pooling (HikariCP)
├─ Pagination (for list endpoints)
└─ Batch operations (for bulk inserts)

Database Optimization:
━━━━━━━━━━━━━━━━━━━━
├─ Indexes on frequently queried columns
├─ Foreign key constraints
├─ Proper data types (INT vs BIGINT)
├─ Archive old orders
└─ Regular backups

Scalability:
━━━━━━━━━
├─ Load balancing (multiple backend instances)
├─ Database replication (master-slave)
├─ Caching layer (Redis)
├─ CDN for static assets
├─ Microservices (future)
└─ Message queues (Kafka/RabbitMQ)
```

---

**This diagram provides a complete visual overview of the e-commerce application architecture!**
