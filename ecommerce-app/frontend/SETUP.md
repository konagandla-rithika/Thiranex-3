# Frontend Setup Instructions

## Quick Start

### 1. Prerequisites
- Node.js 14 or higher
- npm 6 or higher (comes with Node.js)

### 2. Install Dependencies

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### 3. Start Development Server

```bash
# Start the React development server
npm start
```

The application will open at: **http://localhost:3000**

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   └── Navbar.js       # Navigation component
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Home.js
│   │   ├── ProductDetails.js
│   │   ├── Cart.js
│   │   ├── Checkout.js
│   │   ├── MyOrders.js
│   │   ├── AdminDashboard.js
│   │   ├── AddProduct.js
│   │   ├── ManageProducts.js
│   │   └── ManageOrders.js
│   ├── utils/
│   │   └── api.js          # API calls using Axios
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Navbar.css
│   │   ├── Auth.css
│   │   ├── Home.css
│   │   ├── ProductDetails.css
│   │   ├── Cart.css
│   │   ├── Checkout.css
│   │   ├── MyOrders.css
│   │   └── Admin.css
│   ├── App.js              # Main app component with routing
│   └── index.js            # React entry point
└── package.json            # Dependencies and scripts
```

## Key Libraries

- **react-router-dom**: Client-side routing
- **axios**: HTTP client for API calls
- **CSS**: Custom styling (no external CSS framework)

## Features Implemented

### User Features
- ✅ Signup and Login
- ✅ View product catalog
- ✅ Search products
- ✅ Filter products by category
- ✅ View product details
- ✅ Add products to cart
- ✅ Manage cart (increase/decrease/remove items)
- ✅ Checkout process
- ✅ View order history
- ✅ Logout

### Admin Features
- ✅ Admin login
- ✅ Dashboard with statistics
- ✅ Add new products
- ✅ Edit existing products
- ✅ Delete products
- ✅ View all orders
- ✅ Update order status

## LocalStorage Usage

The application uses browser localStorage for:
- **User Session**: Stores logged-in user data
- **User ID**: Used in API headers for identification

```javascript
// User object stored in localStorage
{
  id: 1,
  name: "User Name",
  email: "user@example.com",
  role: "USER" // or "ADMIN"
}
```

## API Integration

All API calls go through `src/utils/api.js`. The backend URL is:
```
http://localhost:8080/api
```

### Custom Header
For authenticated requests, the following header is added:
```
X-User-Id: <user-id>
```

## Environment Variables (Optional)

You can create a `.env` file for environment-specific configurations:

```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

Then use in code:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';
```

## Debugging

### Enable Debug Mode
Check the browser console (F12) for:
- API request/response logs
- Redux actions (if Redux is used)
- Component lifecycle logs

### Common Issues

1. **Cannot connect to backend**
   - Ensure backend is running on http://localhost:8080
   - Check console for CORS errors
   - Verify backend CORS configuration

2. **Page refresh clears user session**
   - User data is stored in localStorage
   - Browser should maintain session across refreshes
   - Check browser localStorage in DevTools

3. **Cart not persisting**
   - Cart is managed on backend
   - Items are fetched from server on page load
   - Ensure user is logged in

## Testing API Endpoints

Open Postman or similar tool and test:

```
Frontend URL: http://localhost:3000
Backend URL: http://localhost:8080

Test User Login:
POST http://localhost:8080/api/auth/login
{
  "email": "user@example.com",
  "password": "user123"
}
```

## Performance Tips

1. **Lazy Loading**: Components can be code-split using React.lazy()
2. **Caching**: API responses could be cached for frequently accessed data
3. **Image Optimization**: Consider optimizing product images
4. **Bundle Size**: Monitor with `npm run build`

## Browser Support

The application works on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### To Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### To Vercel
```bash
# Install Vercel CLI
npm install -g vercel
vercel
```

### To Custom Server
```bash
npm run build
# Serve 'build' folder using your server (nginx, Apache, etc.)
```

## Available Scripts

```bash
npm start       # Start development server
npm build       # Create production build
npm test        # Run tests
npm eject       # Eject configuration (irreversible)
```

---

Frontend is ready! Ensure backend is running on port 8080.
