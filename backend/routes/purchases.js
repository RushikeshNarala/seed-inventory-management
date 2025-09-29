const express = require('express');
const { getAll, getOne, runQuery } = require('../database/database');
const { authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// Get all purchases
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { agent, date, seedType, searchTerm } = req.query;
    
    let sql = `
      SELECT 
        p.*,
        c.name as customerName,
        c.phone as customerPhone,
        c.village as customerVillage,
        u.name as agentName,
        u.phone as agentPhone
      FROM purchases p
      LEFT JOIN customers c ON p.customerId = c.id
      LEFT JOIN users u ON p.agentId = u.id
      WHERE 1=1
    `;
    
    const params = [];
    
    // Filter by agent
    if (agent) {
      sql += ' AND (u.name LIKE ? OR u.username LIKE ?)';
      params.push(`%${agent}%`, `%${agent}%`);
    }
    
    // Filter by date
    if (date) {
      sql += ' AND p.date = ?';
      params.push(date);
    }
    
    // Filter by search term
    if (searchTerm) {
      sql += ' AND (c.name LIKE ? OR p.notes LIKE ?)';
      params.push(`%${searchTerm}%`, `%${searchTerm}%`);
    }
    
    sql += ' ORDER BY p.date DESC, p.createdAt DESC';
    
    const purchases = await getAll(sql, params);
    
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
    console.error('Get purchases error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch purchases'
    });
  }
});

// Get single purchase
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const purchase = await getOne(
      `SELECT 
        p.*,
        c.name as customerName,
        c.phone as customerPhone,
        c.village as customerVillage,
        u.name as agentName,
        u.phone as agentPhone
      FROM purchases p
      LEFT JOIN customers c ON p.customerId = c.id
      LEFT JOIN users u ON p.agentId = u.id
      WHERE p.id = ?`,
      [id]
    );

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: 'Purchase not found'
      });
    }

    // Get purchase items
    const items = await getAll(
      'SELECT st.name, pi.quantity, pi.price, pi.totalPrice FROM purchase_items pi JOIN seed_types st ON pi.seedTypeId = st.id WHERE pi.purchaseId = ?',
      [id]
    );
    
    purchase.items = items;

    res.json({
      success: true,
      data: purchase
    });
  } catch (error) {
    console.error('Get purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch purchase'
    });
  }
});

// Create new purchase
router.post('/', authenticateToken, requirePermission('add'), async (req, res) => {
  try {
    const { customerId, totalAmount, items, notes, date } = req.body;
    
    if (!customerId || !totalAmount || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Customer ID, total amount, and items are required'
      });
    }

    // Start transaction
    await runQuery('BEGIN TRANSACTION');

    try {
      // Create purchase
      const purchaseResult = await runQuery(
        'INSERT INTO purchases (customerId, agentId, totalAmount, notes, date) VALUES (?, ?, ?, ?, ?)',
        [customerId, req.user.id, totalAmount, notes, date || new Date().toISOString().split('T')[0]]
      );

      const purchaseId = purchaseResult.id;

      // Add purchase items
      for (const item of items) {
        await runQuery(
          'INSERT INTO purchase_items (purchaseId, seedTypeId, quantity, price, totalPrice) VALUES (?, ?, ?, ?, ?)',
          [purchaseId, item.seedTypeId, item.quantity, item.price, item.totalPrice]
        );

        // Update stock quantity
        await runQuery(
          'UPDATE seed_types SET stockQuantity = stockQuantity - ? WHERE id = ?',
          [item.quantity, item.seedTypeId]
        );
      }

      // Update customer total orders and spent
      await runQuery(
        'UPDATE customers SET totalOrders = totalOrders + 1, totalSpent = totalSpent + ? WHERE id = ?',
        [totalAmount, customerId]
      );

      await runQuery('COMMIT');

      res.status(201).json({
        success: true,
        message: 'Purchase created successfully',
        data: { id: purchaseId }
      });
    } catch (error) {
      await runQuery('ROLLBACK');
      throw error;
    }
  } catch (error) {
    console.error('Create purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create purchase'
    });
  }
});

// Update purchase
router.put('/:id', authenticateToken, requirePermission('edit'), async (req, res) => {
  try {
    const { id } = req.params;
    const { totalAmount, items, notes, status } = req.body;

    // Check if purchase exists
    const purchase = await getOne('SELECT * FROM purchases WHERE id = ?', [id]);
    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: 'Purchase not found'
      });
    }

    // Update purchase
    await runQuery(
      'UPDATE purchases SET totalAmount = COALESCE(?, totalAmount), notes = COALESCE(?, notes), status = COALESCE(?, status), updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [totalAmount, notes, status, id]
    );

    // Update items if provided
    if (items && Array.isArray(items)) {
      // Delete existing items
      await runQuery('DELETE FROM purchase_items WHERE purchaseId = ?', [id]);
      
      // Add new items
      for (const item of items) {
        await runQuery(
          'INSERT INTO purchase_items (purchaseId, seedTypeId, quantity, price, totalPrice) VALUES (?, ?, ?, ?, ?)',
          [id, item.seedTypeId, item.quantity, item.price, item.totalPrice]
        );
      }
    }

    res.json({
      success: true,
      message: 'Purchase updated successfully'
    });
  } catch (error) {
    console.error('Update purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update purchase'
    });
  }
});

// Delete purchase
router.delete('/:id', authenticateToken, requirePermission('delete'), async (req, res) => {
  try {
    const { id } = req.params;

    // Check if purchase exists
    const purchase = await getOne('SELECT * FROM purchases WHERE id = ?', [id]);
    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: 'Purchase not found'
      });
    }

    // Start transaction
    await runQuery('BEGIN TRANSACTION');

    try {
      // Get purchase items to restore stock
      const items = await getAll('SELECT * FROM purchase_items WHERE purchaseId = ?', [id]);
      
      // Restore stock quantities
      for (const item of items) {
        await runQuery(
          'UPDATE seed_types SET stockQuantity = stockQuantity + ? WHERE id = ?',
          [item.quantity, item.seedTypeId]
        );
      }

      // Delete purchase items
      await runQuery('DELETE FROM purchase_items WHERE purchaseId = ?', [id]);
      
      // Delete purchase
      await runQuery('DELETE FROM purchases WHERE id = ?', [id]);

      // Update customer totals
      await runQuery(
        'UPDATE customers SET totalOrders = totalOrders - 1, totalSpent = totalSpent - ? WHERE id = ?',
        [purchase.totalAmount, purchase.customerId]
      );

      await runQuery('COMMIT');

      res.json({
        success: true,
        message: 'Purchase deleted successfully'
      });
    } catch (error) {
      await runQuery('ROLLBACK');
      throw error;
    }
  } catch (error) {
    console.error('Delete purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete purchase'
    });
  }
});

module.exports = router;

