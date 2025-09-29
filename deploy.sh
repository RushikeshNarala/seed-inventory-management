#!/bin/bash

# Deployment Script for Seed Inventory Management System
echo "🌱 Starting deployment process..."

# Step 1: Build frontend
echo "📦 Building frontend..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Frontend build failed!"
    exit 1
fi

echo "✅ Frontend built successfully!"

# Step 2: Check if backend dependencies are installed
echo "🔧 Checking backend dependencies..."
cd backend
if [ ! -d "node_modules" ]; then
    echo "📥 Installing backend dependencies..."
    npm install
fi

# Step 3: Initialize database if needed
echo "🗄️ Checking database..."
if [ ! -f "database/inventory.db" ]; then
    echo "📊 Initializing database..."
    npm run init-db
fi

echo "✅ Backend is ready!"

# Step 4: Test backend locally
echo "🧪 Testing backend..."
npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 5

# Test health endpoint
curl -f http://localhost:5001/api/health > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ Backend is working!"
else
    echo "❌ Backend health check failed!"
    kill $BACKEND_PID
    exit 1
fi

# Stop test server
kill $BACKEND_PID

echo "🎉 Everything is ready for deployment!"
echo ""
echo "Next steps:"
echo "1. Push your code to GitHub"
echo "2. Deploy backend to Railway/Render"
echo "3. Deploy frontend to Vercel/Netlify"
echo "4. Update environment variables"
echo "5. Test your live website"
