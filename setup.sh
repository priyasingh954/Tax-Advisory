#!/bin/bash
echo "Installing dependencies..."

echo "→ Backend"
cd backend && npm install

echo "→ Frontend"
cd ../frontend && npm install

echo ""
echo "✓ Done! Now:"
echo "1. Copy backend/.env.example to backend/.env and fill in your details"
echo "2. Run: cd backend && npm run dev"
echo "3. Run: cd frontend && npm start"
echo ""
echo "Admin panel: http://localhost:3000/admin (admin / admin123)"
