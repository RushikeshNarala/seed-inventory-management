import React, { useState, useEffect } from 'react';
import './AgentHistoryPage.css';
import apiService from '../services/api';

function AgentHistoryPage({ user }) {
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [agentHistory, setAgentHistory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  // Load agents data on component mount
  useEffect(() => {
    loadAgentsData();
  }, []);

  const loadAgentsData = async () => {
    try {
      const response = await apiService.getAgents();
      if (response.success) {
        setAgents(response.data);
      } else {
        console.error('Failed to load agents:', response.message);
      }
    } catch (error) {
      console.error('Error loading agents:', error);
    }
  };

  const handleAgentSelect = async (agent) => {
    setSelectedAgent(agent);
    setIsLoading(true);
    
    try {
      await loadAgentHistory(agent);
    } catch (error) {
      console.error('Error loading agent history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAgentHistory = async (agent) => {
    if (!agent) return;
    
    try {
      // Get agent details with statistics
      const response = await apiService.getAgent(agent.id);
      if (response.success) {
        setAgentHistory({
          purchases: response.data.purchases || [],
          customers: response.data.customers || [],
          totalPurchases: response.data.totalPurchases || 0,
          totalPurchaseCount: response.data.purchaseCount || 0
        });
      }
    } catch (error) {
      console.error('Error loading agent history:', error);
    }
  };

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = (agent.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (agent.phone || '').includes(searchTerm) ||
                         (agent.village || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || agent.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const formatCurrency = (amount) => {
    const numAmount = parseFloat(amount) || 0;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(numAmount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  return (
    <div className="agent-history-page">
      <div className="page-header">
        <h1>Agent History</h1>
        <p>Select an agent to view their details and performance</p>
      </div>

      <div className="main-container">
        {/* Left Side - Agent List */}
        <div className="agents-list">
          <div className="list-header">
            <h2>Agents</h2>
            <div className="search-filter">
              <div className="search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search agents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="role-filter"
              >
                <option value="all">All Roles</option>
                <option value="senior_agent">Senior Agent</option>
                <option value="agent">Agent</option>
                <option value="junior_agent">Junior Agent</option>
              </select>
            </div>
          </div>
          
          <div className="agents-list-content">
            {filteredAgents.map(agent => (
              <div
                key={agent.id}
                className={`agent-list-item ${selectedAgent?.id === agent.id ? 'selected' : ''}`}
                onClick={() => handleAgentSelect(agent)}
              >
                <div className="agent-avatar">
                  <i className="fas fa-user"></i>
                </div>
                <div className="agent-info">
                  <h3>{agent.name}</h3>
                  <p className="agent-role">{agent.role.replace('_', ' ').toUpperCase()}</p>
                  <p className="agent-village">{agent.village}</p>
                </div>
                <div className="agent-status">
                  <span className={`status-dot ${agent.isActive ? 'active' : 'inactive'}`}></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Agent Details */}
        <div className="agent-details">
          {selectedAgent ? (
            isLoading ? (
              <div className="loading-state">
                <i className="fas fa-spinner fa-spin"></i>
                <p>Loading agent details...</p>
              </div>
            ) : (
              <div className="details-content">
                {/* Agent Profile */}
                <div className="agent-profile">
                  <div className="profile-header">
                    <div className="profile-avatar">
                      <i className="fas fa-user"></i>
                    </div>
                    <div className="profile-info">
                      <h2>{selectedAgent.name}</h2>
                      <p className="profile-role">{selectedAgent.role.replace('_', ' ').toUpperCase()}</p>
                      <div className="profile-contact">
                        <span><i className="fas fa-phone"></i> {selectedAgent.phone}</span>
                        <span><i className="fas fa-map-marker-alt"></i> {selectedAgent.village}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Stats */}
                <div className="performance-stats">
                  <div className="stat-card">
                    <div className="stat-icon">
                      <i className="fas fa-chart-line"></i>
                    </div>
                    <div className="stat-content">
                      <h3>{formatCurrency(selectedAgent.todayPurchases)}</h3>
                      <p>Today's Sales</p>
                    </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon">
                      <i className="fas fa-coins"></i>
                    </div>
                    <div className="stat-content">
                      <h3>{formatCurrency(selectedAgent.totalPurchases)}</h3>
                      <p>Total Sales</p>
                    </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon">
                      <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-content">
                      <h3>{selectedAgent.customersAdded}</h3>
                      <p>Customers Added</p>
                    </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon">
                      <i className="fas fa-shopping-cart"></i>
                    </div>
                    <div className="stat-content">
                      <h3>{selectedAgent.purchaseCount}</h3>
                      <p>Total Orders</p>
                    </div>
                  </div>
                </div>

                {/* Purchase History */}
                <div className="purchase-history">
                  <h3>Purchase History</h3>
                  {agentHistory && agentHistory.purchases.length > 0 ? (
                    <div className="purchases-list">
                      {agentHistory.purchases.map((purchase, index) => (
                        <div key={index} className="purchase-item">
                          <div className="purchase-date">
                            {formatDate(purchase.date)}
                          </div>
                          <div className="purchase-details">
                            <h4>{purchase.customerName}</h4>
                            <p>{purchase.items?.map(item => item.name).join(', ') || 'N/A'}</p>
                            <p>Quantity: {purchase.items?.reduce((sum, item) => sum + item.quantity, 0) || 0}</p>
                          </div>
                          <div className="purchase-amount">
                            {formatCurrency(purchase.totalAmount)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-data">
                      <i className="fas fa-shopping-cart"></i>
                      <p>No purchase history found</p>
                    </div>
                  )}
                </div>

                {/* Customers */}
                <div className="customers-section">
                  <h3>Customers Added</h3>
                  {agentHistory && agentHistory.customers.length > 0 ? (
                    <div className="customers-list">
                      {agentHistory.customers.map((customer, index) => (
                        <div key={index} className="customer-item">
                          <div className="customer-avatar">
                            <i className="fas fa-user"></i>
                          </div>
                          <div className="customer-info">
                            <h4>{customer.name}</h4>
                            <p>{customer.phone}</p>
                            <p>{customer.village}</p>
                          </div>
                          <div className="customer-stats">
                            <span className="customer-orders">
                              {customer.totalOrders || 0} orders
                            </span>
                            <span className="customer-total">
                              {formatCurrency(customer.totalSpent || 0)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-data">
                      <i className="fas fa-users"></i>
                      <p>No customers added by this agent</p>
                    </div>
                  )}
                </div>
              </div>
            )
          ) : (
            <div className="no-selection">
              <i className="fas fa-user-friends"></i>
              <h3>Select an Agent</h3>
              <p>Choose an agent from the list to view their details and performance</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AgentHistoryPage;
