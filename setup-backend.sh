#!/bin/bash

echo "🚀 Setting up Seed Inventory Backend..."

# Create backend directory if it doesn't exist
mkdir -p backend/database
mkdir -p backend/routes
mkdir -p backend/middleware
mkdir -p backend/scripts

# Navigate to backend directory
cd backend

echo "📦 Installing backend dependencies..."
npm install

echo "🗄️ Initializing database..."
npm run init-db

echo "✅ Backend setup complete!"
echo ""
echo "To start the backend server:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "API Health Check: http://localhost:5000/api/health"

