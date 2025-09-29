# Seed Inventory Management System - Backend Setup

This guide will help you set up the complete backend with database for your Seed Inventory Management System.

## 🚀 Quick Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Initialize Database
```bash
npm run init-db
```

### 3. Start Backend Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

## 📊 Database Schema

The system uses SQLite database with the following tables:

### Users Table
- **id**: Primary key
- **username**: Unique username
- **password**: Hashed password
- **role**: admin, manager, senior_agent, agent, junior_agent
- **permissions**: JSON array of permissions
- **name**: Full name
- **phone**: Phone number
- **village**: Village name
- **isActive**: Account status
- **joinDate**: When user joined

### Customers Table
- **id**: Primary key
- **name**: Customer name
- **phone**: Phone number
- **village**: Village name
- **addedBy**: User ID who added the customer
- **totalOrders**: Total number of orders
- **totalSpent**: Total amount spent

### Purchases Table
- **id**: Primary key
- **customerId**: Reference to customer
- **agentId**: Reference to agent
- **totalAmount**: Total purchase amount
- **status**: completed, pending, cancelled
- **date**: Purchase date
- **notes**: Additional notes

### Purchase Items Table
- **id**: Primary key
- **purchaseId**: Reference to purchase
- **seedTypeId**: Reference to seed type
- **quantity**: Quantity purchased
- **price**: Price per unit
- **totalPrice**: Total price for this item

### Seed Types Table
- **id**: Primary key
- **name**: Seed type name
- **description**: Description
- **pricePerKg**: Price per kilogram
- **stockQuantity**: Available stock
- **isActive**: Whether seed type is active

## 🔐 Default Users

The system comes with pre-configured users:

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| admin | admin123 | admin | Full access |
| manager | manager123 | manager | View, Add, Edit, Export |
| senior_agent | senior123 | senior_agent | View, Add, Edit |
| agent1 | agent123 | agent | View, Add |
| agent2 | agent456 | agent | View, Add |
| agent3 | agent789 | agent | View, Add |
| junior_agent | junior123 | junior_agent | View, Add |

## 🌱 Default Seed Types

The system includes these seed types:

- Wheat Seeds (₹150/kg)
- Rice Seeds (₹200/kg)
- Corn Seeds (₹180/kg)
- Tomato Seeds (₹50/kg)
- Onion Seeds (₹120/kg)
- Potato Seeds (₹80/kg)
- Cotton Seeds (₹300/kg)
- Sugarcane Seeds (₹250/kg)

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify token
- `POST /api/auth/logout` - Logout

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Create user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Purchases
- `GET /api/purchases` - Get all purchases
- `GET /api/purchases/:id` - Get single purchase
- `POST /api/purchases` - Create purchase
- `PUT /api/purchases/:id` - Update purchase
- `DELETE /api/purchases/:id` - Delete purchase

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get single customer
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer
- `GET /api/customers/:id/purchases` - Get customer's purchases

### Agents
- `GET /api/agents` - Get all agents with statistics (admin only)
- `GET /api/agents/:id` - Get agent details (admin only)
- `GET /api/agents/:id/purchases` - Get agent's purchases
- `GET /api/agents/:id/customers` - Get agent's customers

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the backend directory:

```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
DB_PATH=./database/inventory.db
NODE_ENV=development
```

### CORS Configuration
The backend is configured to allow requests from:
- Development: `http://localhost:3000`
- Production: Update the CORS origin in `server.js`

## 🚀 Production Deployment

### 1. Database Migration
For production, consider migrating to PostgreSQL or MySQL:

```bash
# Install PostgreSQL driver
npm install pg

# Update database/database.js to use PostgreSQL
```

### 2. Environment Variables
Set production environment variables:
- `NODE_ENV=production`
- `JWT_SECRET=strong_random_secret`
- `DB_CONNECTION_STRING=postgresql://user:password@host:port/database`

### 3. Security
- Change default JWT secret
- Use HTTPS in production
- Set up proper CORS origins
- Enable rate limiting
- Use environment variables for sensitive data

## 🐛 Troubleshooting

### Database Issues
```bash
# Reset database
rm backend/database/inventory.db
npm run init-db
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Permission Issues
```bash
# Make scripts executable
chmod +x setup-backend.sh
```

## 📝 Development

### Adding New Features
1. Create new route files in `backend/routes/`
2. Add middleware in `backend/middleware/`
3. Update database schema if needed
4. Test API endpoints

### Database Queries
Use the helper functions in `database/database.js`:
- `runQuery()` - For INSERT, UPDATE, DELETE
- `getOne()` - For single record
- `getAll()` - For multiple records

## 🎯 Next Steps

1. **Start the backend server**
2. **Update frontend API URL** in `src/services/api.js`
3. **Test the complete system**
4. **Add more features as needed**

The backend is now ready to handle all your inventory management needs with a proper database!

