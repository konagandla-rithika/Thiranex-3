import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Get user from localStorage
const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Get auth headers with user ID
const getAuthHeaders = () => {
  const user = getUser();
  return {
    'X-User-Id': user ? user.id : null,
    'Content-Type': 'application/json'
  };
};

// Auth APIs
export const signupUser = (data) => {
  return axios.post(`${API_BASE_URL}/auth/signup`, data);
};

export const loginUser = (data) => {
  return axios.post(`${API_BASE_URL}/auth/login`, data);
};

// Product APIs
export const getAllProducts = () => {
  return axios.get(`${API_BASE_URL}/products`);
};

export const getProductById = (id) => {
  return axios.get(`${API_BASE_URL}/products/${id}`);
};

export const getProductsByCategory = (category) => {
  return axios.get(`${API_BASE_URL}/products/category/${category}`);
};

export const searchProducts = (query) => {
  return axios.get(`${API_BASE_URL}/products/search`, {
    params: { query }
  });
};

export const createProduct = (data) => {
  return axios.post(`${API_BASE_URL}/products`, data, {
    headers: getAuthHeaders()
  });
};

export const updateProduct = (id, data) => {
  return axios.put(`${API_BASE_URL}/products/${id}`, data, {
    headers: getAuthHeaders()
  });
};

export const deleteProduct = (id) => {
  return axios.delete(`${API_BASE_URL}/products/${id}`, {
    headers: getAuthHeaders()
  });
};

// Cart APIs
export const addToCart = (productId, quantity) => {
  return axios.post(
    `${API_BASE_URL}/cart/add`,
    { productId, quantity },
    { headers: getAuthHeaders() }
  );
};

export const getCart = () => {
  return axios.get(`${API_BASE_URL}/cart`, {
    headers: getAuthHeaders()
  });
};

export const updateCartItem = (id, quantity) => {
  return axios.put(
    `${API_BASE_URL}/cart/${id}`,
    { quantity },
    { headers: getAuthHeaders() }
  );
};

export const removeFromCart = (id) => {
  return axios.delete(`${API_BASE_URL}/cart/${id}`, {
    headers: getAuthHeaders()
  });
};

export const clearCart = () => {
  return axios.delete(`${API_BASE_URL}/cart/clear`, {
    headers: getAuthHeaders()
  });
};

// Order APIs
export const checkout = () => {
  return axios.post(
    `${API_BASE_URL}/orders/checkout`,
    {},
    { headers: getAuthHeaders() }
  );
};

export const getUserOrders = () => {
  return axios.get(`${API_BASE_URL}/orders/my-orders`, {
    headers: getAuthHeaders()
  });
};

export const getAllOrders = () => {
  return axios.get(`${API_BASE_URL}/orders`, {
    headers: getAuthHeaders()
  });
};

export const updateOrderStatus = (id, status) => {
  return axios.put(
    `${API_BASE_URL}/orders/${id}/status`,
    { status },
    { headers: getAuthHeaders() }
  );
};
