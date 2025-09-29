const express = require('express');
const { getAll, getOne } = require('../database/database');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get all agents with their statistics
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { searchTerm, role } = req.query;
    
    let sql = `
      SELECT 
        u.id,
        u.name,
        u.phone,
        u.village,
        u.role,
        u.isActive,
        u.joinDate,
        COALESCE(SUM(p.totalAmount), 0) as totalPurchases,
        COALESCE(SUM(CASE WHEN p.date = DATE('now') THEN p.totalAmount ELSE 0 END), 0) as todayPurchases,
        COALESCE(COUNT(DISTINCT c.id), 0) as customersAdded,
        COALESCE(COUNT(p.id), 0) as purchaseCount,
        MAX(p.date) as lastPurchaseDate
      FROM users u
      LEFT JOIN purchases p ON u.id = p.agentId
      LEFT JOIN customers c ON u.id = c.addedBy
      WHERE u.role IN ('agent', 'senior_agent', 'junior_agent')
    `;
    
    const params = [];
    
    // Filter by role
    if (role && role !== 'all') {
      sql += ' AND u.role = ?';
      params.push(role);
    }
    
    // Filter by search term
    if (searchTerm) {
      sql += ' AND (u.name LIKE ? OR u.phone LIKE ? OR u.village LIKE ?)';
      params.push(`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`);
    }
    
    sql += ' GROUP BY u.id ORDER BY u.name';
    
    const agents = await getAll(sql, params);

    res.json({
      success: true,
      data: agents
    });
  } catch (error) {
    console.error('Get agents error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch agents'
    });
  }
});

// Get single agent with detailed statistics
router.get('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get agent basic info
    const agent = await getOne(
      'SELECT id, name, phone, village, role, isActive, joinDate FROM users WHERE id = ? AND role IN ("agent", "senior_agent", "junior_agent")',
      [id]
    );

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    // Get agent statistics
    const stats = await getOne(`
      SELECT 
        COALESCE(SUM(p.totalAmount), 0) as totalPurchases,
        COALESCE(SUM(CASE WHEN p.date = DATE('now') THEN p.totalAmount ELSE 0 END), 0) as todayPurchases,
        COALESCE(COUNT(DISTINCT c.id), 0) as customersAdded,
        COALESCE(COUNT(p.id), 0) as purchaseCount
      FROM users u
      LEFT JOIN purchases p ON u.id = p.agentId
      LEFT JOIN customers c ON u.id = c.addedBy
      WHERE u.id = ?
    `, [id]);

    // Get recent purchases
    const purchases = await getAll(`
      SELECT 
        p.*,
        c.name as customerName,
        c.phone as customerPhone,
        c.village as customerVillage
      FROM purchases p
      LEFT JOIN customers c ON p.customerId = c.id
      WHERE p.agentId = ?
      ORDER BY p.date DESC, p.createdAt DESC
      LIMIT 10
    `, [id]);

    // Get purchase items for each purchase
    for (let purchase of purchases) {
      const items = await getAll(
        'SELECT st.name, pi.quantity, pi.price, pi.totalPrice FROM purchase_items pi JOIN seed_types st ON pi.seedTypeId = st.id WHERE pi.purchaseId = ?',
        [purchase.id]
      );
      purchase.items = items;
    }

    // Get customers added by agent
    const customers = await getAll(`
      SELECT 
        c.*,
        COALESCE(COUNT(p.id), 0) as totalOrders,
        COALESCE(SUM(p.totalAmount), 0) as totalSpent
      FROM customers c
      LEFT JOIN purchases p ON c.id = p.customerId
      WHERE c.addedBy = ?
      GROUP BY c.id
      ORDER BY c.createdAt DESC
    `, [id]);

    res.json({
      success: true,
      data: {
        ...agent,
        ...stats,
        purchases,
        customers
      }
    });
  } catch (error) {
    console.error('Get agent details error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch agent details'
    });
  }
});

// Get agent's purchase history
router.get('/:id/purchases', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 50, offset = 0 } = req.query;
    
    const purchases = await getAll(`
      SELECT 
        p.*,
        c.name as customerName,
        c.phone as customerPhone,
        c.village as customerVillage
      FROM purchases p
      LEFT JOIN customers c ON p.customerId = c.id
      WHERE p.agentId = ?
      ORDER BY p.date DESC, p.createdAt DESC
      LIMIT ? OFFSET ?
    `, [id, parseInt(limit), parseInt(offset)]);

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
    console.error('Get agent purchases error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch agent purchases'
    });
  }
});

// Get agent's customers
router.get('/:id/customers', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    
    const customers = await getAll(`
      SELECT 
        c.*,
        COALESCE(COUNT(p.id), 0) as totalOrders,
        COALESCE(SUM(p.totalAmount), 0) as totalSpent,
        MAX(p.date) as lastPurchaseDate
      FROM customers c
      LEFT JOIN purchases p ON c.id = p.customerId
      WHERE c.addedBy = ?
      GROUP BY c.id
      ORDER BY c.createdAt DESC
    `, [id]);

    res.json({
      success: true,
      data: customers
    });
  } catch (error) {
    console.error('Get agent customers error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch agent customers'
    });
  }
});

module.exports = router;

