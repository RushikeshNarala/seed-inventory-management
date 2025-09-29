const express = require('express');
const { getAll, getOne, runQuery } = require('../database/database');
const { authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// Get all customers
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { agent, village, searchTerm } = req.query;
    
    let sql = `
      SELECT 
        c.*,
        u.name as addedByName,
        u.phone as addedByPhone
      FROM customers c
      LEFT JOIN users u ON c.addedBy = u.id
      WHERE 1=1
    `;
    
    const params = [];
    
    // Filter by agent
    if (agent) {
      sql += ' AND (u.name LIKE ? OR u.username LIKE ?)';
      params.push(`%${agent}%`, `%${agent}%`);
    }
    
    // Filter by village
    if (village) {
      sql += ' AND c.village LIKE ?';
      params.push(`%${village}%`);
    }
    
    // Filter by search term
    if (searchTerm) {
      sql += ' AND (c.name LIKE ? OR c.phone LIKE ?)';
      params.push(`%${searchTerm}%`, `%${searchTerm}%`);
    }
    
    sql += ' ORDER BY c.createdAt DESC';
    
    const customers = await getAll(sql, params);

    res.json({
      success: true,
      data: customers
    });
  } catch (error) {
    console.error('Get customers error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customers'
    });
  }
});

// Get single customer
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const customer = await getOne(
      `SELECT 
        c.*,
        u.name as addedByName,
        u.phone as addedByPhone
      FROM customers c
      LEFT JOIN users u ON c.addedBy = u.id
      WHERE c.id = ?`,
      [id]
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.json({
      success: true,
      data: customer
    });
  } catch (error) {
    console.error('Get customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customer'
    });
  }
});

// Create new customer
router.post('/', authenticateToken, requirePermission('add'), async (req, res) => {
  try {
    const { name, phone, village } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Customer name is required'
      });
    }

    // Check if customer with same phone already exists
    if (phone) {
      const existingCustomer = await getOne('SELECT id FROM customers WHERE phone = ?', [phone]);
      if (existingCustomer) {
        return res.status(400).json({
          success: false,
          message: 'Customer with this phone number already exists'
        });
      }
    }

    // Create customer
    const result = await runQuery(
      'INSERT INTO customers (name, phone, village, addedBy) VALUES (?, ?, ?, ?)',
      [name, phone, village, req.user.id]
    );

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: { id: result.id }
    });
  } catch (error) {
    console.error('Create customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create customer'
    });
  }
});

// Update customer
router.put('/:id', authenticateToken, requirePermission('edit'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, village } = req.body;

    // Check if customer exists
    const customer = await getOne('SELECT id FROM customers WHERE id = ?', [id]);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    // Check if phone is taken by another customer
    if (phone) {
      const phoneTaken = await getOne(
        'SELECT id FROM customers WHERE phone = ? AND id != ?',
        [phone, id]
      );
      if (phoneTaken) {
        return res.status(400).json({
          success: false,
          message: 'Phone number already taken by another customer'
        });
      }
    }

    // Update customer
    await runQuery(
      'UPDATE customers SET name = COALESCE(?, name), phone = COALESCE(?, phone), village = COALESCE(?, village), updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [name, phone, village, id]
    );

    res.json({
      success: true,
      message: 'Customer updated successfully'
    });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update customer'
    });
  }
});

// Delete customer
router.delete('/:id', authenticateToken, requirePermission('delete'), async (req, res) => {
  try {
    const { id } = req.params;

    // Check if customer exists
    const customer = await getOne('SELECT id FROM customers WHERE id = ?', [id]);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    // Check if customer has purchases
    const purchases = await getOne('SELECT id FROM purchases WHERE customerId = ? LIMIT 1', [id]);
    if (purchases) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete customer with existing purchases'
      });
    }

    // Delete customer
    await runQuery('DELETE FROM customers WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete customer'
    });
  }
});

// Get customer's purchase history
router.get('/:id/purchases', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const purchases = await getAll(
      `SELECT 
        p.*,
        u.name as agentName,
        u.phone as agentPhone
      FROM purchases p
      LEFT JOIN users u ON p.agentId = u.id
      WHERE p.customerId = ?
      ORDER BY p.date DESC, p.createdAt DESC`,
      [id]
    );

    // Get purchase items for each purchase
    for (let purchase of purchases) {
      const items = await getAll(
        'SELECT st.name, pi.quantity, pi.price, pi.totalPrice FROM purchase_items pi JOIN seed_types st ON pi.seedTypeId = st.id WHERE pi.purchaseId = ?',
        [purchase.id]
      );
      purchase.items = items;
    }

    res.json({
      success: true,
      data: purchases
    });
  } catch (error) {
    console.error('Get customer purchases error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customer purchases'
    });
  }
});

module.exports = router;

