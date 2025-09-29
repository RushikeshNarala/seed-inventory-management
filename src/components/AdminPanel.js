import React, { useState, useEffect } from 'react';
import './AdminPanel.css';
import AgentHistoryPage from './AgentHistoryPage';
import apiService from '../services/api';

function AdminPanel({ user }) {
  const [users, setUsers] = useState([]);
  const [allPurchases, setAllPurchases] = useState([]);
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    role: 'agent',
    permissions: ['view', 'add']
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, purchases, customers, agentHistory
  const [purchaseFilters, setPurchaseFilters] = useState({
    agent: '',
    date: '',
    seedType: '',
    searchTerm: ''
  });
  const [customerFilters, setCustomerFilters] = useState({
    agent: '',
    village: '',
    seedType: '',
    searchTerm: ''
  });

  // Load all users and purchases
  useEffect(() => {
    loadUsers();
    loadPurchases();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await apiService.getUsers();
      if (response.success) {
        setUsers(response.data);
      }
    } catch (error) {
      console.error('Error loading users:', error);
      setMessage({ text: 'Failed to load users', type: 'error' });
    }
  };

  const loadPurchases = async () => {
    try {
      const response = await apiService.getPurchases();
      if (response.success) {
        setAllPurchases(response.data);
      }
    } catch (error) {
      console.error('Error loading purchases:', error);
    }
  };

  // Refresh purchases data when component mounts or when purchases change
  useEffect(() => {
    const refreshData = () => {
      const savedPurchases = localStorage.getItem('seedPurchases');
      if (savedPurchases) {
        const parsedPurchases = JSON.parse(savedPurchases);
        setAllPurchases(parsedPurchases);
        console.log('Admin Panel: Refreshed purchases data:', parsedPurchases.length, 'items');
      }
    };

    // Initial refresh
    refreshData();

    // Set up interval for regular refresh
    const interval = setInterval(refreshData, 3000); // Check every 3 seconds

    // Also listen for storage events (when data changes in other tabs)
    const handleStorageChange = (e) => {
      if (e.key === 'seedPurchases') {
        refreshData();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Filter purchases based on criteria
  const filteredPurchases = allPurchases.filter(purchase => {
    const matchesAgent = !purchaseFilters.agent || purchase.addedBy === purchaseFilters.agent;
    const matchesDate = !purchaseFilters.date || purchase.date === purchaseFilters.date;
    const matchesSeedType = !purchaseFilters.seedType || purchase.seedType === purchaseFilters.seedType;
    const matchesSearch = !purchaseFilters.searchTerm || 
      purchase.farmerName.toLowerCase().includes(purchaseFilters.searchTerm.toLowerCase()) ||
      purchase.village.toLowerCase().includes(purchaseFilters.searchTerm.toLowerCase()) ||
      purchase.seedType.toLowerCase().includes(purchaseFilters.searchTerm.toLowerCase()) ||
      (purchase.farmerPhone && purchase.farmerPhone.toLowerCase().includes(purchaseFilters.searchTerm.toLowerCase())) ||
      (purchase.accountNumber && purchase.accountNumber.toLowerCase().includes(purchaseFilters.searchTerm.toLowerCase())) ||
      (purchase.ifscCode && purchase.ifscCode.toLowerCase().includes(purchaseFilters.searchTerm.toLowerCase()));

    return matchesAgent && matchesDate && matchesSeedType && matchesSearch;
  });

  // Extract unique customers from purchases
  const allCustomers = allPurchases.reduce((customers, purchase) => {
    const existingCustomer = customers.find(c => 
      c.farmerName === purchase.farmerName && 
      c.farmerPhone === purchase.farmerPhone &&
      c.village === purchase.village
    );
    
    if (!existingCustomer) {
      customers.push({
        id: `${purchase.farmerName}-${purchase.farmerPhone}-${purchase.village}`,
        farmerName: purchase.farmerName,
        farmerPhone: purchase.farmerPhone || 'No Phone',
        accountNumber: purchase.accountNumber || 'No Account',
        ifscCode: purchase.ifscCode || 'No IFSC',
        village: purchase.village,
        firstPurchase: purchase.date,
        lastPurchase: purchase.date,
        totalPurchases: 1,
        totalWeight: purchase.totalWeight,
        totalAmount: purchase.totalAmount,
        seedTypes: [purchase.seedType],
        addedBy: purchase.addedBy
      });
    } else {
      // Update existing customer stats
      existingCustomer.totalPurchases += 1;
      existingCustomer.totalWeight += purchase.totalWeight;
      existingCustomer.totalAmount += purchase.totalAmount;
      existingCustomer.lastPurchase = purchase.date > existingCustomer.lastPurchase ? purchase.date : existingCustomer.lastPurchase;
      if (!existingCustomer.seedTypes.includes(purchase.seedType)) {
        existingCustomer.seedTypes.push(purchase.seedType);
      }
    }
    return customers;
  }, []);

  // Filter customers based on criteria
  const filteredCustomers = allCustomers.filter(customer => {
    const matchesAgent = !customerFilters.agent || customer.addedBy === customerFilters.agent;
    const matchesVillage = !customerFilters.village || customer.village.toLowerCase().includes(customerFilters.village.toLowerCase());
    const matchesSeedType = !customerFilters.seedType || customer.seedTypes.includes(customerFilters.seedType);
    const matchesSearch = !customerFilters.searchTerm || 
      customer.farmerName.toLowerCase().includes(customerFilters.searchTerm.toLowerCase()) ||
      customer.village.toLowerCase().includes(customerFilters.searchTerm.toLowerCase()) ||
      (customer.farmerPhone && customer.farmerPhone.toLowerCase().includes(customerFilters.searchTerm.toLowerCase())) ||
      (customer.accountNumber && customer.accountNumber.toLowerCase().includes(customerFilters.searchTerm.toLowerCase())) ||
      (customer.ifscCode && customer.ifscCode.toLowerCase().includes(customerFilters.searchTerm.toLowerCase()));

    return matchesAgent && matchesVillage && matchesSeedType && matchesSearch;
  });

  // Get unique villages and seed types for better filtering
  const uniqueVillages = [...new Set(allCustomers.map(c => c.village))].sort();
  const uniqueSeedTypes = [...new Set(allCustomers.flatMap(c => c.seedTypes))].sort();

  // Get top customers by purchase value
  const topCustomers = [...allCustomers]
    .sort((a, b) => b.totalAmount - a.totalAmount)
    .slice(0, 5);

  const handleAddUser = async (e) => {
    e.preventDefault();
    
    if (!newUser.username || !newUser.password) {
      setMessage({ text: 'Please fill in all required fields.', type: 'error' });
      return;
    }

    try {
      const response = await apiService.createUser({
        username: newUser.username,
        password: newUser.password,
        role: newUser.role,
        permissions: newUser.permissions,
        name: newUser.name || '',
        phone: newUser.phone || '',
        village: newUser.village || ''
      });

      if (response.success) {
        setMessage({ text: 'User added successfully!', type: 'success' });
        setNewUser({
          username: '',
          password: '',
          role: 'agent',
          permissions: ['view', 'add']
        });
        // Reload users to get the updated list
        await loadUsers();
      } else {
        setMessage({ text: response.message || 'Failed to create user', type: 'error' });
      }
    } catch (error) {
      console.error('Error creating user:', error);
      setMessage({ text: 'Failed to create user', type: 'error' });
    }

    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const handleDeleteUser = async (userId) => {
    if (userId === 1) { // Admin user ID
      setMessage({ text: 'Cannot delete admin user.', type: 'error' });
      return;
    }

    if (window.confirm(`Are you sure you want to delete this user?`)) {
      try {
        const response = await apiService.deleteUser(userId);
        if (response.success) {
          setMessage({ text: 'User deleted successfully!', type: 'success' });
          await loadUsers(); // Reload users
        } else {
          setMessage({ text: response.message || 'Failed to delete user', type: 'error' });
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        setMessage({ text: 'Failed to delete user', type: 'error' });
      }
      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
    }
  };

  const toggleUserStatus = (username) => {
    if (username === 'admin') {
      setMessage({ text: 'Cannot deactivate admin user.', type: 'error' });
      return;
    }

    const updatedUsers = users.map(u => 
      u.username === username ? { ...u, isActive: !u.isActive } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('systemUsers', JSON.stringify(updatedUsers));
    
    const user = users.find(u => u.username === username);
    setMessage({ 
      text: `User "${username}" ${user.isActive ? 'deactivated' : 'activated'} successfully!`, 
      type: 'success' 
    });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#dc3545';
      case 'manager': return '#fd7e14';
      case 'senior_agent': return '#ffc107';
      case 'agent': return '#17a2b8';
      case 'junior_agent': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const getPurchasesByUser = (username) => {
    return allPurchases.filter(p => p.addedBy === username).length;
  };

  const getTotalValueByUser = (username) => {
    return allPurchases
      .filter(p => p.addedBy === username)
      .reduce((sum, p) => sum + p.totalAmount, 0);
  };

  return (
    <div className="admin-panel">
      <div className="container">
        {/* Header */}
        <header className="page-header">
          <h1><i className="fas fa-shield-alt"></i> Admin Panel</h1>
          <p>System administration and user management</p>
          <div className="user-info-banner">
            <i className="fas fa-user-circle"></i>
            <span>Logged in as: <strong>{user.username}</strong> ({user.role})</span>
          </div>
        </header>

        {/* Message Display */}
        {message.text && (
          <div className={`message ${message.type}-message`}>
            <i className={`fas fa-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
            {message.text}
          </div>
        )}


        {/* Tab Navigation */}
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-chart-bar"></i> Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <i className="fas fa-users-cog"></i> User Management
          </button>
          <button 
            className={`tab-btn ${activeTab === 'purchases' ? 'active' : ''}`}
            onClick={() => setActiveTab('purchases')}
          >
            <i className="fas fa-history"></i> Purchase History
          </button>
          <button 
            className={`tab-btn ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            <i className="fas fa-user-friends"></i> All Customers
          </button>
          <button 
            className={`tab-btn ${activeTab === 'agentHistory' ? 'active' : ''}`}
            onClick={() => setActiveTab('agentHistory')}
          >
            <i className="fas fa-user-chart"></i> Agent History
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="overview-section">
            <h2><i className="fas fa-chart-bar"></i> System Overview</h2>
            <div className="overview-grid">
              <div className="overview-card">
                <div className="overview-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="overview-content">
                  <h3>Total Users</h3>
                  <p>{users.length}</p>
                  <small>{users.filter(u => u.isActive).length} Active</small>
                </div>
              </div>
              <div className="overview-card">
                <div className="overview-icon">
                  <i className="fas fa-sack-dollar"></i>
                </div>
                <div className="overview-content">
                  <h3>Total Purchases</h3>
                  <p>{allPurchases.length}</p>
                  <small>Across all users</small>
                </div>
              </div>
              <div className="overview-card">
                <div className="overview-icon">
                  <i className="fas fa-weight-hanging"></i>
                </div>
                <div className="overview-content">
                  <h3>Total Weight</h3>
                  <p>{allPurchases.reduce((sum, p) => sum + p.totalWeight, 0).toFixed(2)} kg</p>
                  <small>All purchases</small>
                </div>
              </div>
              <div className="overview-card">
                <div className="overview-icon">
                  <i className="fas fa-rupee-sign"></i>
                </div>
                <div className="overview-content">
                  <h3>Total Value</h3>
                  <p>₹{allPurchases.reduce((sum, p) => sum + p.totalAmount, 0).toFixed(2)}</p>
                  <small>All purchases</small>
                </div>
              </div>
              <div className="overview-card">
                <div className="overview-icon">
                  <i className="fas fa-user-friends"></i>
                </div>
                <div className="overview-content">
                  <h3>Total Customers</h3>
                  <p>{allCustomers.length}</p>
                  <small>Unique farmers</small>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            {/* Add New User */}
            <div className="add-user-section">
              <h2><i className="fas fa-user-plus"></i> Add New User</h2>
              <form onSubmit={handleAddUser} className="add-user-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="username">Username *</label>
                    <input
                      type="text"
                      id="username"
                      value={newUser.username}
                      onChange={(e) => setNewUser(prev => ({ ...prev, username: e.target.value }))}
                      placeholder="Enter username"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="password">Password *</label>
                    <input
                      type="password"
                      id="password"
                      value={newUser.password}
                      onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                      placeholder="Enter password"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="role">Role *</label>
                    <select
                      id="role"
                      value={newUser.role}
                      onChange={(e) => {
                        const role = e.target.value;
                        let permissions = ['view', 'add'];
                        
                        if (role === 'admin') permissions = ['view', 'add', 'edit', 'delete', 'export'];
                        else if (role === 'manager') permissions = ['view', 'add', 'edit', 'export'];
                        else if (role === 'senior_agent') permissions = ['view', 'add', 'edit'];
                        
                        setNewUser(prev => ({ ...prev, role, permissions }));
                      }}
                    >
                      <option value="agent">Agent</option>
                      <option value="senior_agent">Senior Agent</option>
                      <option value="manager">Manager</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Permissions</label>
                    <div className="permissions-list">
                      {['view', 'add', 'edit', 'delete', 'export'].map(permission => (
                        <label key={permission} className="permission-checkbox">
                          <input
                            type="checkbox"
                            checked={newUser.permissions.includes(permission)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewUser(prev => ({
                                  ...prev,
                                  permissions: [...prev.permissions, permission]
                                }));
                              } else {
                                setNewUser(prev => ({
                                  ...prev,
                                  permissions: prev.permissions.filter(p => p !== permission)
                                }));
                              }
                            }}
                          />
                          <span>{permission}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-plus"></i> Add User
                </button>
              </form>
            </div>

            {/* User Management */}
            <div className="users-section">
              <h2><i className="fas fa-users-cog"></i> User Management</h2>
              <div className="users-table-container">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Role</th>
                      <th>Permissions</th>
                      <th>Status</th>
                      <th>Purchases</th>
                      <th>Total Value</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(userItem => (
                      <tr key={userItem.username} className={!userItem.isActive ? 'inactive-user' : ''}>
                        <td>
                          <div className="user-info">
                            <i className="fas fa-user-circle"></i>
                            <span>{userItem.username}</span>
                          </div>
                        </td>
                        <td>
                          <span 
                            className="role-badge"
                            style={{ backgroundColor: getRoleColor(userItem.role) }}
                          >
                            {userItem.role}
                          </span>
                        </td>
                        <td>
                          <div className="permissions-display">
                            {userItem.permissions.map(perm => (
                              <span key={perm} className="permission-tag">{perm}</span>
                            ))}
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${userItem.isActive ? 'active' : 'inactive'}`}>
                            {userItem.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td>{getPurchasesByUser(userItem.username)}</td>
                        <td>₹{getTotalValueByUser(userItem.username).toFixed(2)}</td>
                        <td>
                          <div className="user-actions">
                            <button
                              className="action-btn toggle-btn"
                              onClick={() => toggleUserStatus(userItem.username)}
                              title={userItem.isActive ? 'Deactivate User' : 'Activate User'}
                            >
                              <i className={`fas fa-${userItem.isActive ? 'pause' : 'play'}`}></i>
                            </button>
                            {userItem.username !== 'admin' && (
                              <button
                                className="action-btn delete-btn"
                                onClick={() => handleDeleteUser(userItem.username)}
                                title="Delete User"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Purchases Tab */}
        {activeTab === 'purchases' && (
          <div className="purchases-section">
            <h2><i className="fas fa-history"></i> All Purchase History</h2>
            
            {/* Filters */}
            <div className="purchase-filters">
              <div className="filter-row">
                <div className="filter-group">
                  <label>Filter by Agent:</label>
                  <select
                    value={purchaseFilters.agent}
                    onChange={(e) => setPurchaseFilters(prev => ({ ...prev, agent: e.target.value }))}
                  >
                    <option value="">All Agents</option>
                    {users.filter(u => u.isActive).map(user => (
                      <option key={user.username} value={user.username}>
                        {user.username} ({user.role})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Filter by Date:</label>
                  <input
                    type="date"
                    value={purchaseFilters.date}
                    onChange={(e) => setPurchaseFilters(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                <div className="filter-group">
                  <label>Filter by Seed Type:</label>
                  <select
                    value={purchaseFilters.seedType}
                    onChange={(e) => setPurchaseFilters(prev => ({ ...prev, seedType: e.target.value }))}
                  >
                    <option value="">All Types</option>
                    <option value="Paddy">Paddy</option>
                    <option value="Maize">Maize</option>
                    <option value="Peanut">Peanut</option>
                    <option value="Turmeric">Turmeric</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="filter-row">
                <div className="filter-group">
                  <label>Search:</label>
                  <input
                    type="text"
                    placeholder="Search by farmer name, village, or seed type..."
                    value={purchaseFilters.searchTerm}
                    onChange={(e) => setPurchaseFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
                  />
                </div>
                <button 
                  className="btn btn-secondary"
                  onClick={() => setPurchaseFilters({ agent: '', date: '', seedType: '', searchTerm: '' })}
                >
                  <i className="fas fa-undo"></i> Clear Filters
                </button>
              </div>
            </div>

            {/* Purchase Statistics */}
            <div className="purchase-stats">
              <div className="stat-item">
                <span className="stat-label">Total Purchases:</span>
                <span className="stat-value">{filteredPurchases.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Weight:</span>
                <span className="stat-value">{filteredPurchases.reduce((sum, p) => sum + p.totalWeight, 0).toFixed(2)} kg</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Value:</span>
                <span className="stat-value">₹{filteredPurchases.reduce((sum, p) => sum + p.totalAmount, 0).toFixed(2)}</span>
              </div>
            </div>

            {/* Purchase Table */}
            <div className="purchase-table-container">
              {filteredPurchases.length === 0 ? (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <h3>No purchases found</h3>
                  <p>No purchases match the current filters.</p>
                </div>
              ) : (
                <table className="purchase-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Agent</th>
                      <th>Farmer Name</th>
                      <th>Village</th>
                      <th>Seed Type</th>
                      <th>Phone</th>
                      <th>Account No.</th>
                      <th>IFSC Code</th>
                      <th>Bags</th>
                      <th>Loose (kg)</th>
                      <th>Total (kg)</th>
                      <th>Rate (₹/kg)</th>
                      <th>Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPurchases.map(purchase => (
                      <tr key={purchase.id}>
                        <td>{new Date(purchase.date).toLocaleDateString('en-IN')}</td>
                        <td>
                          <span className="agent-badge">{purchase.addedBy || 'Unknown'}</span>
                        </td>
                        <td>{purchase.farmerName}</td>
                        <td>{purchase.village}</td>
                        <td><span className="seed-type-badge">{purchase.seedType}</span></td>
                        <td>{purchase.farmerPhone || '-'}</td>
                        <td>{purchase.accountNumber || '-'}</td>
                        <td>{purchase.ifscCode || '-'}</td>
                        <td>{purchase.bags}</td>
                        <td>{purchase.looseWeight.toFixed(2)} kg</td>
                        <td><strong>{purchase.totalWeight.toFixed(2)} kg</strong></td>
                        <td>₹{purchase.rate.toFixed(2)}</td>
                        <td><strong>₹{purchase.totalAmount.toFixed(2)}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="customers-section">
            <h2><i className="fas fa-user-friends"></i> All Customers (Farmers)</h2>
            <p>View and filter all customers who have made purchases</p>

            {/* Customer Filters */}
            <div className="customer-filters">
              <div className="filter-row">
                <div className="filter-group">
                  <label>Filter by Agent:</label>
                  <select
                    value={customerFilters.agent}
                    onChange={(e) => setCustomerFilters(prev => ({ ...prev, agent: e.target.value }))}
                  >
                    <option value="">All Agents</option>
                    {users.filter(u => u.isActive).map(user => (
                      <option key={user.username} value={user.username}>
                        {user.username} ({user.role})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Filter by Village:</label>
                  <select
                    value={customerFilters.village}
                    onChange={(e) => setCustomerFilters(prev => ({ ...prev, village: e.target.value }))}
                  >
                    <option value="">All Villages</option>
                    {uniqueVillages.map(village => (
                      <option key={village} value={village}>{village}</option>
                    ))}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Filter by Seed Type:</label>
                  <select
                    value={customerFilters.seedType}
                    onChange={(e) => setCustomerFilters(prev => ({ ...prev, seedType: e.target.value }))}
                  >
                    <option value="">All Types</option>
                    {uniqueSeedTypes.map(seedType => (
                      <option key={seedType} value={seedType}>{seedType}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="filter-row">
                <div className="filter-group">
                  <label>Search:</label>
                  <input
                    type="text"
                    placeholder="Search by farmer name, village, phone, account number, or IFSC code..."
                    value={customerFilters.searchTerm}
                    onChange={(e) => setCustomerFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
                  />
                </div>
                <button 
                  className="btn btn-secondary"
                  onClick={() => setCustomerFilters({ agent: '', village: '', seedType: '', searchTerm: '' })}
                >
                  <i className="fas fa-undo"></i> Clear Filters
                </button>
              </div>
            </div>

            {/* Customer Statistics */}
            <div className="customer-stats">
              <div className="stat-item">
                <span className="stat-label">Total Customers:</span>
                <span className="stat-value">{filteredCustomers.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Weight:</span>
                <span className="stat-value">{filteredCustomers.reduce((sum, c) => sum + c.totalWeight, 0).toFixed(2)} kg</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Value:</span>
                <span className="stat-value">₹{filteredCustomers.reduce((sum, c) => sum + c.totalAmount, 0).toFixed(2)}</span>
              </div>
            </div>

            {/* Top Customers */}
            {topCustomers.length > 0 && (
              <div className="top-customers-section">
                <h3><i className="fas fa-trophy"></i> Top 5 Customers by Purchase Value</h3>
                <div className="top-customers-grid">
                  {topCustomers.map((customer, index) => (
                    <div key={customer.id} className="top-customer-card">
                      <div className="rank-badge">#{index + 1}</div>
                      <div className="customer-info">
                        <h4>{customer.farmerName}</h4>
                        <p><i className="fas fa-map-marker-alt"></i> {customer.village}</p>
                        <p><i className="fas fa-phone"></i> {customer.farmerPhone}</p>
                        <p><i className="fas fa-shopping-cart"></i> {customer.totalPurchases} purchases</p>
                        <p><i className="fas fa-weight-hanging"></i> {customer.totalWeight.toFixed(2)} kg</p>
                        <p><i className="fas fa-rupee-sign"></i> ₹{customer.totalAmount.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Table */}
            <div className="customer-table-container">
              {filteredCustomers.length === 0 ? (
                <div className="empty-state">
                  <i className="fas fa-user-friends"></i>
                  <h3>No customers found</h3>
                  <p>No customers match the current filters.</p>
                </div>
              ) : (
                <table className="customer-table">
                  <thead>
                    <tr>
                      <th>Farmer Name</th>
                      <th>Phone</th>
                      <th>Account No.</th>
                      <th>IFSC Code</th>
                      <th>Village</th>
                      <th>First Purchase</th>
                      <th>Last Purchase</th>
                      <th>Total Purchases</th>
                      <th>Total Weight (kg)</th>
                      <th>Total Value (₹)</th>
                      <th>Seed Types</th>
                      <th>Added By</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map(customer => (
                      <tr key={customer.id}>
                        <td><strong>{customer.farmerName}</strong></td>
                        <td>{customer.farmerPhone}</td>
                        <td>{customer.accountNumber}</td>
                        <td>{customer.ifscCode}</td>
                        <td>{customer.village}</td>
                        <td>{new Date(customer.firstPurchase).toLocaleDateString('en-IN')}</td>
                        <td>{new Date(customer.lastPurchase).toLocaleDateString('en-IN')}</td>
                        <td><span className="purchase-count-badge">{customer.totalPurchases}</span></td>
                        <td><strong>{customer.totalWeight.toFixed(2)}</strong></td>
                        <td><strong>₹{customer.totalAmount.toFixed(2)}</strong></td>
                        <td>
                          <div className="seed-types-list">
                            {customer.seedTypes.map((seedType, index) => (
                              <span key={index} className="seed-type-tag">{seedType}</span>
                            ))}
                          </div>
                        </td>
                        <td>
                          <span className="agent-badge">{customer.addedBy || 'Unknown'}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Agent History Tab */}
        {activeTab === 'agentHistory' && (
          <div className="agent-history-tab">
            <AgentHistoryPage user={user} />
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
