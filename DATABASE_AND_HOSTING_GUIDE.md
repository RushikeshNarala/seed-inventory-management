# 🗄️ Database & Hosting Guide

## Current Database Setup

### ✅ **What You Have:**
- **SQLite Database**: `backend/database/inventory.db`
- **Tables**: users, customers, seed_types, purchases, purchase_items
- **Default Admin**: username: `admin`, password: `password`

### 🔧 **Database Structure:**
```
inventory.db
├── users (id, username, password, role, permissions, etc.)
├── customers (id, name, phone, village, etc.)
├── seed_types (id, name, pricePerKg, stockQuantity, etc.)
├── purchases (id, customerId, agentId, totalAmount, etc.)
└── purchase_items (id, purchaseId, seedTypeId, quantity, etc.)
```

## 🚀 **Hosting Database Options**

### **Option 1: Railway (Recommended - Easy)**
- **Cost**: $5/month
- **Database**: SQLite file included
- **Backup**: Automatic
- **Setup**: Just deploy your backend folder

### **Option 2: Render (Free Tier Available)**
- **Cost**: Free tier available
- **Database**: SQLite file included
- **Backup**: Manual
- **Setup**: Connect GitHub repo

### **Option 3: DigitalOcean App Platform**
- **Cost**: $5-12/month
- **Database**: SQLite file included
- **Backup**: Automatic
- **Setup**: Connect GitHub repo

### **Option 4: AWS/Google Cloud (Advanced)**
- **Cost**: Pay-as-you-go
- **Database**: Can use PostgreSQL/MySQL
- **Backup**: Automatic
- **Setup**: More complex

## 📊 **Database Management**

### **Current Status:**
```bash
# Check database
cd backend
sqlite3 database/inventory.db

# View users
SELECT id, username, role, isActive FROM users;

# View purchases
SELECT COUNT(*) FROM purchases;

# Exit SQLite
.quit
```

### **Backup Your Database:**
```bash
# Create backup
cp database/inventory.db database/inventory_backup_$(date +%Y%m%d).db

# Restore from backup
cp database/inventory_backup_20241229.db database/inventory.db
```

## 🌐 **Hosting Your Application**

### **Step 1: Deploy Backend (Database Included)**
1. **Railway**: 
   - Connect GitHub repo
   - Select `backend` folder
   - Deploy automatically
   - Database file is included

2. **Render**:
   - Connect GitHub repo
   - Set build command: `npm install`
   - Set start command: `npm start`
   - Database file is included

### **Step 2: Deploy Frontend**
1. **Vercel**: 
   - Connect GitHub repo
   - Auto-detects React app
   - Set environment variable: `REACT_APP_API_URL=https://your-backend-url.com/api`

2. **Netlify**:
   - Connect GitHub repo
   - Set build command: `npm run build`
   - Set publish directory: `build`
   - Set environment variable: `REACT_APP_API_URL=https://your-backend-url.com/api`

## 🔄 **Database Migration (If Needed)**

### **From SQLite to PostgreSQL (Advanced):**
```bash
# Install pgloader
brew install pgloader  # macOS
# or
sudo apt-get install pgloader  # Ubuntu

# Migrate data
pgloader inventory.db postgresql://user:pass@host:port/dbname
```

### **Database Schema Export:**
```sql
-- Export schema
.schema users
.schema customers
.schema seed_types
.schema purchases
.schema purchase_items
```

## 🛡️ **Database Security**

### **Current Security:**
- ✅ Passwords are hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ SQL injection protection
- ✅ Rate limiting

### **Production Security:**
- 🔒 Use strong JWT secrets
- 🔒 Enable HTTPS
- 🔒 Regular backups
- 🔒 Monitor access logs

## 📈 **Scaling Your Database**

### **When to Upgrade:**
- **< 1000 users**: SQLite is fine
- **1000-10000 users**: Consider PostgreSQL
- **> 10000 users**: PostgreSQL + Redis

### **Database Options by Scale:**
1. **Small (0-1000 users)**: SQLite (current)
2. **Medium (1000-10000 users)**: PostgreSQL
3. **Large (10000+ users)**: PostgreSQL + Redis + Load Balancer

## 🚨 **Important Notes**

### **Database File Location:**
- **Local**: `backend/database/inventory.db`
- **Hosted**: Same file, automatically included
- **Backup**: Always backup before major changes

### **Environment Variables:**
```bash
# Backend (.env)
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-key
DB_PATH=./database/inventory.db

# Frontend (.env)
REACT_APP_API_URL=https://your-backend-url.com/api
```

## 🆘 **Troubleshooting**

### **Common Issues:**
1. **Database locked**: Restart backend
2. **Permission denied**: Check file permissions
3. **Data not saving**: Check API connections
4. **Login fails**: Verify user exists in database

### **Debug Commands:**
```bash
# Check database file
ls -la backend/database/

# Test database connection
cd backend && node -e "const db = require('./database/database'); console.log('DB connected');"

# View all users
sqlite3 backend/database/inventory.db "SELECT * FROM users;"
```

## 🎯 **Next Steps**

1. **Test locally**: Create agents and verify login
2. **Deploy backend**: Use Railway/Render
3. **Deploy frontend**: Use Vercel/Netlify
4. **Set up monitoring**: Check logs regularly
5. **Backup database**: Regular backups
6. **Scale when needed**: Upgrade to PostgreSQL if needed

Your current SQLite setup is perfect for getting started and can handle thousands of users!
