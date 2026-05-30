import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, checkout } from '../utils/api';
import '../styles/Checkout.css';

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await getCart();
      setCartItems(response.data);
    } catch (error) {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.productPrice * item.quantity), 0);
  };

  const handleCheckout = async () => {
    setProcessing(true);
    try {
      const response = await checkout();
      // Checkout successful
      navigate('/my-orders');
    } catch (error) {
      setError('Checkout failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading checkout...</div>;
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-container">
        <div className="no-data">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="checkout-content">
        <div className="checkout-left">
          <div className="section">
            <h3>Shipping Address</h3>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={user?.name || ''} disabled />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={user?.email || ''} disabled />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input type="text" placeholder="Enter your address" />
            </div>
            <div className="form-group">
              <label>City</label>
              <input type="text" placeholder="Enter your city" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>State</label>
                <input type="text" placeholder="State" />
              </div>
              <div className="form-group">
                <label>Postal Code</label>
                <input type="text" placeholder="Postal code" />
              </div>
            </div>
          </div>

          <div className="section">
            <h3>Order Items</h3>
            <div className="order-items">
              {cartItems.map((item) => (
                <div key={item.id} className="order-item">
                  <div className="item-details">
                    <span className="item-name">{item.productName}</span>
                    <span className="item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="item-price">₹{(item.productPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="checkout-right">
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>Included</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{calculateTotal().toFixed(2)}</span>
            </div>

            <div className="payment-method">
              <h4>Payment Method</h4>
              <label>
                <input type="radio" name="payment" value="card" defaultChecked />
                Credit/Debit Card
              </label>
              <label>
                <input type="radio" name="payment" value="upi" />
                UPI
              </label>
              <label>
                <input type="radio" name="payment" value="cod" />
                Cash on Delivery
              </label>
            </div>

            <button
              onClick={handleCheckout}
              className="btn btn-success full-width"
              disabled={processing}
            >
              {processing ? 'Processing...' : 'Place Order'}
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="btn btn-secondary full-width"
              disabled={processing}
            >
              Back to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
