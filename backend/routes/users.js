const express = require('express');
const bcrypt = require('bcryptjs');
const { getAll, getOne, runQuery } = require('../database/database');
const { authenticateToken, requireRole, requirePermission } = require('../middleware/auth');

const router = express.Router();

// Get all users (admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const users = await getAll(
      'SELECT id, username, role, permissions, isActive, name, phone, village, joinDate FROM users ORDER BY createdAt DESC'
    );

    const usersWithPermissions = users.map(user => ({
      ...user,
      permissions: JSON.parse(user.permissions || '[]')
    }));

    res.json({
      success: true,
      data: usersWithPermissions
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
});

// Get single user
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Users can only view their own profile unless they're admin
    if (req.user.role !== 'admin' && req.user.id !== parseInt(id)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const user = await getOne(
      'SELECT id, username, role, permissions, isActive, name, phone, village, joinDate FROM users WHERE id = ?',
      [id]
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        ...user,
        permissions: JSON.parse(user.permissions || '[]')
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user'
    });
  }
});

// Create new user (admin only)
router.post('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { username, password, role, permissions, name, phone, village } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Username, password, and role are required'
      });
    }

    // Check if username already exists
    const existingUser = await getOne('SELECT id FROM users WHERE username = ?', [username]);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Username already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const result = await runQuery(
      'INSERT INTO users (username, password, role, permissions, name, phone, village) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, role, JSON.stringify(permissions || ['view', 'add']), name, phone, village]
    );

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: { id: result.id }
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create user'
    });
  }
});

// Update user (admin only)
router.put('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { username, role, permissions, name, phone, village, isActive } = req.body;

    // Check if user exists
    const existingUser = await getOne('SELECT id FROM users WHERE id = ?', [id]);
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if username is taken by another user
    if (username) {
      const usernameTaken = await getOne(
        'SELECT id FROM users WHERE username = ? AND id != ?',
        [username, id]
      );
      if (usernameTaken) {
        return res.status(400).json({
          success: false,
          message: 'Username already taken'
        });
      }
    }

    // Update user
    await runQuery(
      'UPDATE users SET username = COALESCE(?, username), role = COALESCE(?, role), permissions = COALESCE(?, permissions), name = COALESCE(?, name), phone = COALESCE(?, phone), village = COALESCE(?, village), isActive = COALESCE(?, isActive), updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [username, role, JSON.stringify(permissions), name, phone, village, isActive, id]
    );

    res.json({
      success: true,
      message: 'User updated successfully'
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user'
    });
  }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const user = await getOne('SELECT id, role FROM users WHERE id = ?', [id]);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent deleting admin users
    if (user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete admin users'
      });
    }

    // Delete user
    await runQuery('DELETE FROM users WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete user'
    });
  }
});

module.exports = router;

