#!/bin/bash

# MERN AI Chatbot - Quick Setup Script
# This script sets up the backend with all dependencies

set -e

echo "🤖 MERN AI Chatbot - Setup Script"
echo "=================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Setup backend
echo "📦 Setting up backend..."
cd backend

if [ ! -f "package.json" ]; then
    echo "❌ backend/package.json not found!"
    exit 1
fi

echo "Installing backend dependencies..."
npm install

if [ ! -f ".env" ]; then
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your API keys!"
fi

cd ..

# Setup frontend
echo ""
echo "📦 Setting up frontend..."

if [ ! -f "package.json" ]; then
    echo "❌ package.json not found!"
    exit 1
fi

echo "Installing frontend dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Edit backend/.env with your API keys:"
echo "   - OPENAI_API_KEY (for OpenAI GPT models)"
echo "   - GOOGLE_API_KEY (for Google Gemini)"
echo "   - JWT_SECRET (generate a random secret)"
echo ""
echo "2. Start MongoDB:"
echo "   - Option A: docker-compose up -d mongodb"
echo "   - Option B: Install MongoDB locally"
echo ""
echo "3. Run the application:"
echo "   - Backend: cd backend && npm run dev"
echo "   - Frontend: npm run dev"
echo ""
echo "4. Or use Docker Compose:"
echo "   - docker-compose up -d"
echo ""
echo "🚀 Happy coding!"
