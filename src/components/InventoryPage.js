import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './InventoryPage.css';

function InventoryPage({ user }) {
  const [purchases, setPurchases] = useState([]);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    farmerName: '',
    village: '',
    seedType: '',
    farmerPhone: '',
    accountNumber: '',
    ifscCode: '',
    bags: '',
    looseWeight: '',
    totalWeight: '0.00',
    rate: '',
    totalAmount: '0.00',
    notes: ''
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeedType, setFilterSeedType] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [editingPurchase, setEditingPurchase] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Get user from localStorage if not passed as prop
  const currentUser = user || JSON.parse(localStorage.getItem('user') || '{}');

  // Permission checks
  const canAdd = currentUser.permissions?.includes('add');
  const canEdit = currentUser.permissions?.includes('edit');
  const canDelete = currentUser.permissions?.includes('delete');
  const canExport = currentUser.permissions?.includes('export');

  // Load purchases from localStorage on component mount
  useEffect(() => {
    const savedPurchases = localStorage.getItem('seedPurchases');
    if (savedPurchases) {
      setPurchases(JSON.parse(savedPurchases));
    } else {
      // Add sample data for testing
      const sampleData = [
        {
          id: '1',
          date: '2024-01-15',
          seedType: 'Paddy',
          farmerName: 'Ramesh Kumar',
          farmerPhone: '9876543210',
          accountNumber: '1234567890',
          ifscCode: 'SBIN0001234',
          village: 'Village A',
          bags: 10,
          looseWeight: 5.5,
          totalWeight: 505.5,
          rate: 45.00,
          totalAmount: 22747.50,
          notes: 'Good quality paddy seeds',
          createdAt: '2024-01-15T10:30:00.000Z',
          addedBy: 'agent1'
        },
        {
          id: '2',
          date: '2024-01-16',
          seedType: 'Maize',
          farmerName: 'Suresh Patel',
          farmerPhone: '8765432109',
          accountNumber: '0987654321',
          ifscCode: 'HDFC0000987',
          village: 'Village B',
          bags: 8,
          looseWeight: 12.0,
          totalWeight: 412.0,
          rate: 42.50,
          totalAmount: 17510.00,
          notes: 'Premium maize variety',
          createdAt: '2024-01-16T14:20:00.000Z',
          addedBy: 'agent2'
        },
        {
          id: '3',
          date: '2024-01-17',
          seedType: 'Peanut',
          farmerName: 'Lakshmi Devi',
          farmerPhone: '',
          accountNumber: '1122334455',
          ifscCode: 'ICIC0001122',
          village: 'Village C',
          bags: 15,
          looseWeight: 8.0,
          totalWeight: 758.0,
          rate: 55.00,
          totalAmount: 41690.00,
          notes: 'Organic peanuts',
          createdAt: '2024-01-17T09:15:00.000Z',
          addedBy: 'agent3'
        }
      ];
      setPurchases(sampleData);
      localStorage.setItem('seedPurchases', JSON.stringify(sampleData));
    }
  }, []);

  // Save purchases to localStorage whenever purchases change
  useEffect(() => {
    localStorage.setItem('seedPurchases', JSON.stringify(purchases));
  }, [purchases]);

  // Calculate total weight when bags or loose weight changes
  useEffect(() => {
    const bags = parseInt(formData.bags) || 0;
    const looseWeight = parseFloat(formData.looseWeight) || 0;
    const totalWeight = (bags * 50) + looseWeight;
    
    setFormData(prev => ({
      ...prev,
      totalWeight: totalWeight.toFixed(2)
    }));
  }, [formData.bags, formData.looseWeight]);

  // Calculate total amount when total weight or rate changes
  useEffect(() => {
    const totalWeight = parseFloat(formData.totalWeight) || 0;
    const rate = parseFloat(formData.rate) || 0;
    const totalAmount = totalWeight * rate;
    
    setFormData(prev => ({
      ...prev,
      totalAmount: totalAmount.toFixed(2)
    }));
  }, [formData.totalWeight, formData.rate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!canAdd) {
      setMessage({ text: 'You do not have permission to add purchases.', type: 'error' });
      return;
    }
    
    // Validate required fields
    if (!formData.date || !formData.seedType || !formData.farmerName || 
        !formData.village || !formData.bags || !formData.looseWeight || !formData.rate) {
      setMessage({ text: 'Please fill in all required fields.', type: 'error' });
      return;
    }

    if (parseInt(formData.bags) < 0 || parseFloat(formData.looseWeight) < 0 || parseFloat(formData.rate) <= 0) {
      setMessage({ text: 'Bags, loose weight, and rate must be valid values.', type: 'error' });
      return;
    }

    if (formData.farmerPhone && formData.farmerPhone.length < 10) {
      setMessage({ text: 'Please enter a valid phone number or leave it empty.', type: 'error' });
      return;
    }

    // Create new purchase
    const newPurchase = {
      id: Date.now().toString(),
      date: formData.date,
      seedType: formData.seedType,
      farmerName: formData.farmerName,
      farmerPhone: formData.farmerPhone,
      accountNumber: formData.accountNumber,
      ifscCode: formData.ifscCode,
      village: formData.village,
      bags: parseInt(formData.bags),
      looseWeight: parseFloat(formData.looseWeight),
      totalWeight: parseFloat(formData.totalWeight),
      rate: parseFloat(formData.rate),
      totalAmount: parseFloat(formData.totalAmount),
      notes: formData.notes,
      createdAt: new Date().toISOString(),
      addedBy: currentUser.username
    };

    // Add to purchases array
    setPurchases(prev => [newPurchase, ...prev]);
    
    
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      farmerName: '',
      village: '',
      seedType: '',
      farmerPhone: '',
      accountNumber: '',
      ifscCode: '',
      bags: '',
      looseWeight: '',
      totalWeight: '0.00',
      rate: '',
      totalAmount: '0.00',
      notes: ''
    });

    setMessage({ text: 'Purchase added successfully!', type: 'success' });
    
    // Clear message after 5 seconds
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const deletePurchase = (id) => {
    if (!canDelete) {
      setMessage({ text: 'You do not have permission to delete purchases.', type: 'error' });
      return;
    }

    if (window.confirm('Are you sure you want to delete this purchase?')) {
      setPurchases(prev => prev.filter(purchase => purchase.id !== id));
      setMessage({ text: 'Purchase deleted successfully!', type: 'success' });
      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
    }
  };

  const editPurchase = (purchase) => {
    if (!canEdit) {
      setMessage({ text: 'You do not have permission to edit purchases.', type: 'error' });
      return;
    }

    setEditingPurchase(purchase);
    setFormData({
      date: purchase.date,
      farmerName: purchase.farmerName,
      village: purchase.village,
      seedType: purchase.seedType,
      farmerPhone: purchase.farmerPhone,
      accountNumber: purchase.accountNumber || '',
      ifscCode: purchase.ifscCode || '',
      bags: purchase.bags.toString(),
      looseWeight: purchase.looseWeight.toString(),
      totalWeight: purchase.totalWeight.toString(),
      rate: purchase.rate.toString(),
      totalAmount: purchase.totalAmount.toString(),
      notes: purchase.notes
    });
    setShowEditModal(true);
  };

  const updatePurchase = (e) => {
    e.preventDefault();
    
    if (!canEdit) {
      setMessage({ text: 'You do not have permission to edit purchases.', type: 'error' });
      return;
    }
    
    // Validate required fields
    if (!formData.date || !formData.seedType || !formData.farmerName || 
        !formData.village || !formData.bags || !formData.looseWeight || !formData.rate) {
      setMessage({ text: 'Please fill in all required fields.', type: 'error' });
      return;
    }

    if (parseInt(formData.bags) < 0 || parseFloat(formData.looseWeight) < 0 || parseFloat(formData.rate) <= 0) {
      setMessage({ text: 'Bags, loose weight, and rate must be valid values.', type: 'error' });
      return;
    }

    if (formData.farmerPhone && formData.farmerPhone.length < 10) {
      setMessage({ text: 'Please enter a valid phone number or leave it empty.', type: 'error' });
      return;
    }

    // Update the purchase
    const updatedPurchase = {
      ...editingPurchase,
      date: formData.date,
      seedType: formData.seedType,
      farmerName: formData.farmerName,
      farmerPhone: formData.farmerPhone,
      accountNumber: formData.accountNumber,
      ifscCode: formData.ifscCode,
      village: formData.village,
      bags: parseInt(formData.bags),
      looseWeight: parseFloat(formData.looseWeight),
      totalWeight: parseFloat(formData.totalWeight),
      rate: parseFloat(formData.rate),
      totalAmount: parseFloat(formData.totalAmount),
      notes: formData.notes,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser.username
    };

    setPurchases(prev => prev.map(p => p.id === editingPurchase.id ? updatedPurchase : p));
    
    // Reset form and close modal
    setFormData({
      date: new Date().toISOString().split('T')[0],
      farmerName: '',
      village: '',
      seedType: '',
      farmerPhone: '',
      accountNumber: '',
      ifscCode: '',
      bags: '',
      looseWeight: '',
      totalWeight: '0.00',
      rate: '',
      totalAmount: '0.00',
      notes: ''
    });
    setEditingPurchase(null);
    setShowEditModal(false);
    setMessage({ text: 'Purchase updated successfully!', type: 'success' });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const cancelEdit = () => {
    setEditingPurchase(null);
    setShowEditModal(false);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      farmerName: '',
      village: '',
      seedType: '',
      farmerPhone: '',
      bags: '',
      looseWeight: '',
      totalWeight: '0.00',
      rate: '',
      totalAmount: '0.00',
      notes: ''
    });
  };

  const exportToPDF = () => {
    if (!canExport) {
      setMessage({ text: 'You do not have permission to export reports.', type: 'error' });
      return;
    }

    // Create PDF content
    const pdfContent = `
      <html>
        <head>
          <title>Seed Purchase Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #2d5a27; text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #4a7c59; color: white; }
            .summary { margin-top: 20px; padding: 15px; background: #f8f9fa; }
            .summary h3 { color: #2d5a27; }
          </style>
        </head>
        <body>
          <h1>Seed Purchase Report</h1>
          <div class="summary">
            <h3>Summary</h3>
            <p><strong>Total Purchases:</strong> ${statistics.totalPurchases}</p>
            <p><strong>Total Weight:</strong> ${statistics.totalWeight.toFixed(2)} kg</p>
            <p><strong>Total Value:</strong> ₹${statistics.totalValue.toFixed(2)}</p>
            <p><strong>Unique Farmers:</strong> ${statistics.uniqueFarmers}</p>
            <p><strong>Report Generated:</strong> ${new Date().toLocaleDateString('en-IN')}</p>
            <p><strong>Generated By:</strong> ${currentUser.username} (${currentUser.role})</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Farmer Name</th>
                <th>Village</th>
                <th>Seed Type</th>
                <th>Phone</th>
                <th>Bags</th>
                <th>Loose (kg)</th>
                <th>Total (kg)</th>
                <th>Rate (₹/kg)</th>
                <th>Total (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${filteredPurchases.map(purchase => `
                <tr>
                  <td>${formatDate(purchase.date)}</td>
                  <td>${purchase.farmerName}</td>
                  <td>${purchase.village}</td>
                  <td>${purchase.seedType}</td>
                  <td>${purchase.farmerPhone || '-'}</td>
                  <td>${purchase.bags}</td>
                  <td>${purchase.looseWeight.toFixed(2)}</td>
                  <td>${purchase.totalWeight.toFixed(2)}</td>
                  <td>₹${purchase.rate.toFixed(2)}</td>
                  <td>₹${purchase.totalAmount.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;

    // Create blob and download
    const blob = new Blob([pdfContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `seed-purchase-report-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    setMessage({ text: 'Report exported successfully!', type: 'success' });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  // Filter purchases based on search and filter criteria (optimized with useMemo)
  const filteredPurchases = useMemo(() => {
    return purchases.filter(purchase => {
      // Role-based filtering: Agents only see their own entries, Admin sees all
      const canViewThisPurchase = currentUser.role === 'admin' || 
                                 purchase.addedBy === currentUser.username ||
                                 (!purchase.addedBy && currentUser.role === 'admin'); // Legacy data

      if (!canViewThisPurchase) {
        return false;
      }

      const matchesSearch = !searchTerm || 
        purchase.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        purchase.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
        purchase.seedType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (purchase.farmerPhone && purchase.farmerPhone.includes(searchTerm)) ||
        (purchase.accountNumber && purchase.accountNumber.includes(searchTerm)) ||
        (purchase.ifscCode && purchase.ifscCode.includes(searchTerm));
      
      const matchesSeedType = !filterSeedType || purchase.seedType === filterSeedType;
      const matchesDate = !filterDate || purchase.date === filterDate;
      
      return matchesSearch && matchesSeedType && matchesDate;
    });
  }, [purchases, currentUser.role, currentUser.username, searchTerm, filterSeedType, filterDate]);

  // Calculate statistics based on filtered purchases (optimized with useMemo)
  const statistics = useMemo(() => {
    const totalPurchases = filteredPurchases.length;
    const totalWeight = filteredPurchases.reduce((sum, p) => sum + (p.totalWeight || 0), 0);
    const totalValue = filteredPurchases.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
    const uniqueFarmers = new Set(filteredPurchases.map(p => p.farmerName)).size;
    
    return { totalPurchases, totalWeight, totalValue, uniqueFarmers };
  }, [filteredPurchases]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  return (
    <div className="inventory-page">
      <div className="container">
        {/* Header */}
        <header className="page-header">
          <h1><i className="fas fa-database"></i> Seed Inventory Management</h1>
          <p>Track your daily seed purchases from local farmers</p>
          {currentUser.username && (
            <div className="user-info-banner">
              <i className="fas fa-user-circle"></i>
              <span>Logged in as: <strong>{currentUser.username}</strong> ({currentUser.role})</span>
            </div>
          )}
        </header>

        {/* Message Display */}
        {message.text && (
          <div className={`message ${message.type}-message`}>
            <i className={`fas fa-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
            {message.text}
          </div>
        )}

        {/* Dashboard Stats */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-sack-dollar"></i>
            </div>
            <div className="stat-content">
              <h3>Total Purchases</h3>
              <p>{statistics.totalPurchases}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-weight-hanging"></i>
            </div>
            <div className="stat-content">
              <h3>Total Weight (kg)</h3>
              <p>{statistics.totalWeight.toFixed(2)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-rupee-sign"></i>
            </div>
            <div className="stat-content">
              <h3>Total Value</h3>
              <p>₹{statistics.totalValue.toFixed(2)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-content">
              <h3>Farmers</h3>
              <p>{statistics.uniqueFarmers}</p>
            </div>
          </div>
        </div>

        {/* Add Purchase Form */}
        {canAdd && (
          <div className="form-section">
            <div className="section-header">
              <h2><i className="fas fa-plus-circle"></i> Add New Purchase</h2>
              <p>Enter details of the seed purchase from farmer</p>
            </div>
            
            <form onSubmit={handleSubmit} className="purchase-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Purchase Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="farmerName">Farmer Name *</label>
                  <input
                    type="text"
                    id="farmerName"
                    name="farmerName"
                    value={formData.farmerName}
                    onChange={handleInputChange}
                    placeholder="Enter farmer's full name"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="village">Village *</label>
                  <input
                    type="text"
                    id="village"
                    name="village"
                    value={formData.village}
                    onChange={handleInputChange}
                    placeholder="Enter village name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="seedType">Seed Type *</label>
                  <select
                    id="seedType"
                    name="seedType"
                    value={formData.seedType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Seed Type</option>
                    <option value="Paddy">Paddy</option>
                    <option value="Maize">Maize</option>
                    <option value="Peanut">Peanut</option>
                    <option value="Turmeric">Turmeric</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="farmerPhone">Farmer Phone Number (Optional)</label>
                  <input
                    type="tel"
                    id="farmerPhone"
                    name="farmerPhone"
                    value={formData.farmerPhone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="accountNumber">Account Number (Optional)</label>
                  <input
                    type="text"
                    id="accountNumber"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleInputChange}
                    placeholder="Enter account number"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="ifscCode">IFSC Code (Optional)</label>
                  <input
                    type="text"
                    id="ifscCode"
                    name="ifscCode"
                    value={formData.ifscCode}
                    onChange={handleInputChange}
                    placeholder="Enter IFSC code"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="bags">Number of Full Bags (50 kg each) *</label>
                  <input
                    type="number"
                    id="bags"
                    name="bags"
                    value={formData.bags}
                    onChange={handleInputChange}
                    placeholder="Enter number of full bags"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="looseWeight">Additional Loose Weight (kg) *</label>
                  <input
                    type="number"
                    id="looseWeight"
                    name="looseWeight"
                    step="0.01"
                    value={formData.looseWeight}
                    onChange={handleInputChange}
                    placeholder="Enter additional loose weight"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="totalWeight">Total Weight (kg)</label>
                  <input
                    type="number"
                    id="totalWeight"
                    name="totalWeight"
                    step="0.01"
                    value={formData.totalWeight}
                    readOnly
                  />
                  <small className="calculation-hint">Auto-calculated: (Bags × 50) + Loose Weight</small>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="rate">Rate per kg (₹) *</label>
                  <input
                    type="number"
                    id="rate"
                    name="rate"
                    step="0.01"
                    value={formData.rate}
                    onChange={handleInputChange}
                    placeholder="Enter rate per kg"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="totalAmount">Total Amount (₹)</label>
                  <input
                    type="number"
                    id="totalAmount"
                    name="totalAmount"
                    step="0.01"
                    value={formData.totalAmount}
                    readOnly
                  />
                  <small className="calculation-hint">Auto-calculated: Total Weight × Rate</small>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="notes">Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any additional notes about this purchase"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-save"></i> Save Purchase
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setFormData({
                      date: new Date().toISOString().split('T')[0],
                      farmerName: '',
                      village: '',
                      seedType: '',
                      farmerPhone: '',
                      accountNumber: '',
                      ifscCode: '',
                      bags: '',
                      looseWeight: '',
                      totalWeight: '0.00',
                      rate: '',
                      totalAmount: '0.00',
                      notes: ''
                    });
                  }}
                >
                  <i className="fas fa-undo"></i> Reset Form
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Purchase History */}
        <div className="history-section">
          <div className="section-header">
            <h2><i className="fas fa-history"></i> Purchase History</h2>
            <div className="history-controls">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search by farmer name, village, seed type, phone, account number, or IFSC code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="fas fa-search"></i>
              </div>
              <div className="filter-controls">
                <select
                  value={filterSeedType}
                  onChange={(e) => setFilterSeedType(e.target.value)}
                >
                  <option value="">All Seed Types</option>
                  <option value="Paddy">Paddy</option>
                  <option value="Maize">Maize</option>
                  <option value="Peanut">Peanut</option>
                  <option value="Turmeric">Turmeric</option>
                </select>
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                />
                {canExport && (
                  <button 
                    className="btn btn-success"
                    onClick={exportToPDF}
                    disabled={filteredPurchases.length === 0}
                  >
                    <i className="fas fa-file-pdf"></i> Export Report
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="table-container">
            {filteredPurchases.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-inbox"></i>
                <h3>No purchases found</h3>
                <p>Add your first purchase using the form above.</p>
              </div>
            ) : (
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>Date</th>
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
                    {(canEdit || canDelete) && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredPurchases.map(purchase => (
                    <tr key={purchase.id}>
                      <td>{formatDate(purchase.date)}</td>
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
                      {(canEdit || canDelete) && (
                        <td>
                          <div className="action-buttons">
                            {canEdit && (
                              <button 
                                className="action-btn edit-btn"
                                onClick={() => editPurchase(purchase)}
                                title="Edit Purchase"
                              >
                                <i className="fas fa-edit"></i>
                              </button>
                            )}
                            {canDelete && (
                              <button 
                                className="action-btn delete-btn"
                                onClick={() => deletePurchase(purchase.id)}
                                title="Delete Purchase"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Edit Purchase Modal */}
        {showEditModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2><i className="fas fa-edit"></i> Edit Purchase</h2>
                <button 
                  className="modal-close"
                  onClick={cancelEdit}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <form onSubmit={updatePurchase} className="purchase-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-date">Purchase Date *</label>
                    <input
                      type="date"
                      id="edit-date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-farmerName">Farmer Name *</label>
                    <input
                      type="text"
                      id="edit-farmerName"
                      name="farmerName"
                      value={formData.farmerName}
                      onChange={handleInputChange}
                      placeholder="Enter farmer's full name"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-village">Village *</label>
                    <input
                      type="text"
                      id="edit-village"
                      name="village"
                      value={formData.village}
                      onChange={handleInputChange}
                      placeholder="Enter village name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-seedType">Seed Type *</label>
                    <select
                      id="edit-seedType"
                      name="seedType"
                      value={formData.seedType}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Seed Type</option>
                      <option value="Paddy">Paddy</option>
                      <option value="Maize">Maize</option>
                      <option value="Peanut">Peanut</option>
                      <option value="Turmeric">Turmeric</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-farmerPhone">Farmer Phone Number (Optional)</label>
                    <input
                      type="tel"
                      id="edit-farmerPhone"
                      name="farmerPhone"
                      value={formData.farmerPhone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-accountNumber">Account Number (Optional)</label>
                    <input
                      type="text"
                      id="edit-accountNumber"
                      name="accountNumber"
                      value={formData.accountNumber}
                      onChange={handleInputChange}
                      placeholder="Enter account number"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-ifscCode">IFSC Code (Optional)</label>
                    <input
                      type="text"
                      id="edit-ifscCode"
                      name="ifscCode"
                      value={formData.ifscCode}
                      onChange={handleInputChange}
                      placeholder="Enter IFSC code"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-bags">Number of Full Bags (50 kg each) *</label>
                    <input
                      type="number"
                      id="edit-bags"
                      name="bags"
                      value={formData.bags}
                      onChange={handleInputChange}
                      placeholder="Enter number of full bags"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-looseWeight">Additional Loose Weight (kg) *</label>
                    <input
                      type="number"
                      id="edit-looseWeight"
                      name="looseWeight"
                      step="0.01"
                      value={formData.looseWeight}
                      onChange={handleInputChange}
                      placeholder="Enter additional loose weight"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-totalWeight">Total Weight (kg)</label>
                    <input
                      type="number"
                      id="edit-totalWeight"
                      name="totalWeight"
                      step="0.01"
                      value={formData.totalWeight}
                      readOnly
                    />
                    <small className="calculation-hint">Auto-calculated: (Bags × 50) + Loose Weight</small>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-rate">Rate per kg (₹) *</label>
                    <input
                      type="number"
                      id="edit-rate"
                      name="rate"
                      step="0.01"
                      value={formData.rate}
                      onChange={handleInputChange}
                      placeholder="Enter rate per kg"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="edit-totalAmount">Total Amount (₹)</label>
                    <input
                      type="number"
                      id="edit-totalAmount"
                      name="totalAmount"
                      step="0.01"
                      value={formData.totalAmount}
                      readOnly
                    />
                    <small className="calculation-hint">Auto-calculated: Total Weight × Rate</small>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="edit-notes">Notes</label>
                    <textarea
                      id="edit-notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Any additional notes about this purchase"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-save"></i> Update Purchase
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={cancelEdit}
                  >
                    <i className="fas fa-times"></i> Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default InventoryPage;
