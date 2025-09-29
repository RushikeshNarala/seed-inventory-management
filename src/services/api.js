const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Helper method to get auth headers
  getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getAuthHeaders(),
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(username, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
  }

  async verifyToken() {
    return this.request('/auth/verify');
  }

  async logout() {
    return this.request('/auth/logout', { method: 'POST' });
  }

  // User endpoints
  async getUsers() {
    return this.request('/users');
  }

  async getUser(id) {
    return this.request(`/users/${id}`);
  }

  async createUser(userData) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async updateUser(id, userData) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    });
  }

  async deleteUser(id) {
    return this.request(`/users/${id}`, { method: 'DELETE' });
  }

  // Purchase endpoints
  async getPurchases(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/purchases${queryParams ? `?${queryParams}` : ''}`);
  }

  async getPurchase(id) {
    return this.request(`/purchases/${id}`);
  }

  async createPurchase(purchaseData) {
    return this.request('/purchases', {
      method: 'POST',
      body: JSON.stringify(purchaseData)
    });
  }

  async updatePurchase(id, purchaseData) {
    return this.request(`/purchases/${id}`, {
      method: 'PUT',
      body: JSON.stringify(purchaseData)
    });
  }

  async deletePurchase(id) {
    return this.request(`/purchases/${id}`, { method: 'DELETE' });
  }

  // Customer endpoints
  async getCustomers(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/customers${queryParams ? `?${queryParams}` : ''}`);
  }

  async getCustomer(id) {
    return this.request(`/customers/${id}`);
  }

  async createCustomer(customerData) {
    return this.request('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData)
    });
  }

  async updateCustomer(id, customerData) {
    return this.request(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customerData)
    });
  }

  async deleteCustomer(id) {
    return this.request(`/customers/${id}`, { method: 'DELETE' });
  }

  async getCustomerPurchases(id) {
    return this.request(`/customers/${id}/purchases`);
  }

  // Agent endpoints
  async getAgents(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/agents${queryParams ? `?${queryParams}` : ''}`);
  }

  async getAgent(id) {
    return this.request(`/agents/${id}`);
  }

  async getAgentPurchases(id, limit = 50, offset = 0) {
    return this.request(`/agents/${id}/purchases?limit=${limit}&offset=${offset}`);
  }

  async getAgentCustomers(id) {
    return this.request(`/agents/${id}/customers`);
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
