import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts, getAllOrders } from '../utils/api';
import '../styles/Admin.css';

function AdminDashboard() {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const productsResponse = await getAllProducts();
      setTotalProducts(productsResponse.data.length);

      const ordersResponse = await getAllOrders();
      const orders = ordersResponse.data;
      setTotalOrders(orders.length);

      const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
      setTotalRevenue(revenue);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card card-blue">
          <h3>Total Products</h3>
          <p className="card-value">{totalProducts}</p>
          <Link to="/admin/manage-products" className="card-link">
            Manage Products →
          </Link>
        </div>

        <div className="card card-green">
          <h3>Total Orders</h3>
          <p className="card-value">{totalOrders}</p>
          <Link to="/admin/manage-orders" className="card-link">
            View Orders →
          </Link>
        </div>

        <div className="card card-purple">
          <h3>Total Revenue</h3>
          <p className="card-value">₹{totalRevenue.toFixed(2)}</p>
          <p className="card-subtitle">All time</p>
        </div>
      </div>

      <div className="admin-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <Link to="/admin/add-product" className="btn btn-primary">
            ➕ Add New Product
          </Link>
          <Link to="/admin/manage-products" className="btn btn-secondary">
            📦 Manage Products
          </Link>
          <Link to="/admin/manage-orders" className="btn btn-secondary">
            📋 View Orders
          </Link>
          <Link to="/" className="btn btn-secondary">
            🏠 Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
