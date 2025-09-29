const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Create database directory if it doesn't exist
const dbDir = path.dirname(require.resolve('../config.env'));
const dbPath = path.join(dbDir, 'database', 'inventory.db');

if (!fs.existsSync(path.dirname(dbPath))) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('✅ Connected to SQLite database');
  }
});

// Create tables
const createTables = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'agent',
          permissions TEXT DEFAULT '["view","add"]',
          isActive BOOLEAN DEFAULT 1,
          name TEXT,
          phone TEXT,
          village TEXT,
          email TEXT,
          resetToken TEXT,
          resetTokenExpiry DATETIME,
          joinDate DATETIME DEFAULT CURRENT_TIMESTAMP,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Customers table
      db.run(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          phone TEXT,
          village TEXT,
          addedBy INTEGER,
          totalOrders INTEGER DEFAULT 0,
          totalSpent REAL DEFAULT 0,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (addedBy) REFERENCES users (id)
        )
      `);

      // Seed types table
      db.run(`
        CREATE TABLE IF NOT EXISTS seed_types (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT UNIQUE NOT NULL,
          description TEXT,
          pricePerKg REAL NOT NULL,
          stockQuantity REAL DEFAULT 0,
          isActive BOOLEAN DEFAULT 1,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Purchases table
      db.run(`
        CREATE TABLE IF NOT EXISTS purchases (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          customerId INTEGER,
          agentId INTEGER,
          totalAmount REAL NOT NULL,
          status TEXT DEFAULT 'completed',
          date DATE DEFAULT CURRENT_DATE,
          notes TEXT,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (customerId) REFERENCES customers (id),
          FOREIGN KEY (agentId) REFERENCES users (id)
        )
      `);

      // Purchase items table
      db.run(`
        CREATE TABLE IF NOT EXISTS purchase_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          purchaseId INTEGER,
          seedTypeId INTEGER,
          quantity REAL NOT NULL,
          price REAL NOT NULL,
          totalPrice REAL NOT NULL,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (purchaseId) REFERENCES purchases (id),
          FOREIGN KEY (seedTypeId) REFERENCES seed_types (id)
        )
      `);

      // Insert default admin user only
      db.run(`
        INSERT OR IGNORE INTO users (username, password, role, permissions, name, phone, village, email) VALUES
        ('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', '["view","add","edit","delete","export"]', 'Admin User', '+91 98765 43210', 'Admin Village', 'admin@agriseed.com')
      `);

      // Insert default seed types
      db.run(`
        INSERT OR IGNORE INTO seed_types (name, description, pricePerKg, stockQuantity) VALUES
        ('Wheat Seeds', 'High quality wheat seeds for farming', 150.00, 1000),
        ('Rice Seeds', 'Premium rice seeds for paddy cultivation', 200.00, 800),
        ('Corn Seeds', 'Hybrid corn seeds for better yield', 180.00, 600),
        ('Tomato Seeds', 'Organic tomato seeds for kitchen garden', 50.00, 200),
        ('Onion Seeds', 'High yielding onion seeds', 120.00, 300),
        ('Potato Seeds', 'Disease resistant potato seeds', 80.00, 500),
        ('Cotton Seeds', 'BT cotton seeds for commercial farming', 300.00, 400),
        ('Sugarcane Seeds', 'High sugar content sugarcane seeds', 250.00, 350)
      `, (err) => {
        if (err) {
          console.error('Error inserting seed types:', err);
          reject(err);
        } else {
          console.log('✅ Database initialized successfully');
          resolve();
        }
      });
    });
  });
};

// Initialize database
createTables()
  .then(() => {
    console.log('🎉 Database setup complete!');
    db.close();
  })
  .catch((err) => {
    console.error('❌ Database setup failed:', err);
    db.close();
  });

module.exports = { db, createTables };
