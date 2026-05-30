import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🛍️ EcommercePro
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/">Home</Link>
          </li>
          
          {user && (
            <>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
              <li>
                <Link to="/my-orders">My Orders</Link>
              </li>
              {user.role === 'ADMIN' && (
                <li className="dropdown">
                  <span>Admin</span>
                  <ul className="dropdown-menu">
                    <li>
                      <Link to="/admin">Dashboard</Link>
                    </li>
                    <li>
                      <Link to="/admin/add-product">Add Product</Link>
                    </li>
                    <li>
                      <Link to="/admin/manage-products">Manage Products</Link>
                    </li>
                    <li>
                      <Link to="/admin/manage-orders">Manage Orders</Link>
                    </li>
                  </ul>
                </li>
              )}
              <li>
                <span className="user-info">Welcome, {user.name}</span>
              </li>
              <li>
                <button className="btn-logout" onClick={onLogout}>
                  Logout
                </button>
              </li>
            </>
          )}
          
          {!user && (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/signup">Signup</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
