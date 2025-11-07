# 🚀 Quick Start Guide - MERN AI Chatbot

Get your AI chatbot running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js 18+ installed (`node -v`)
- [ ] npm or yarn installed
- [ ] MongoDB OR Docker installed
- [ ] At least ONE AI provider API key:
  - OpenAI API key (for GPT-4, GPT-3.5)
  - Google API key (for Gemini)

## Installation Methods

### Method 1: Automated Setup (Recommended)

```bash
# Run the setup script
./setup.sh

# Edit backend environment file
cd backend
nano .env  # or use your preferred editor

# Add your API keys:
OPENAI_API_KEY=sk-your-key-here
GOOGLE_API_KEY=your-google-key-here
JWT_SECRET=generate-a-random-secret-here

# Start MongoDB (choose one):
# Option A: Docker
docker-compose up -d mongodb

# Option B: Local MongoDB
# (if installed locally, it should start automatically)

# Start the backend (in backend directory)
npm run dev

# In a new terminal, start the frontend (in project root)
cd ..
npm run dev
```

### Method 2: Docker Compose (Easiest)

```bash
# 1. Setup environment
cp backend/.env.example backend/.env
nano backend/.env  # Add your API keys

# 2. Start everything
docker-compose up -d

# Done! 
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
# MongoDB: localhost:27017
```

### Method 3: Manual Setup

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env
nano .env  # Add API keys
npm run dev  # Keep this running

# 2. Frontend (new terminal)
cd ..
npm install
npm run dev  # Keep this running

# 3. MongoDB
# Start your local MongoDB or use Docker:
# docker run -d -p 27017:27017 --name mongodb mongo:7
```

## Generate Secure JWT Secret

```bash
# Option 1: OpenSSL
openssl rand -base64 32

# Option 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Add the output to JWT_SECRET in backend/.env
```

## Getting API Keys

### OpenAI
1. Visit https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)

### Google Gemini
1. Visit https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Get API key"
4. Copy the key

## Verify Installation

```bash
# Check backend health
curl http://localhost:5000/health

# Expected response:
# {"status":"ok","timestamp":"...","environment":"development"}

# Check frontend
# Open http://localhost:5173 in your browser
```

## First Time Usage

1. **Register a user** (via API or implement UI):
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

2. **Save the token** from response

3. **Start chatting** (via frontend UI):
   - Select provider (OpenAI or Gemini)
   - Select model (GPT-4, Gemini Pro, etc.)
   - Type your message and hit send!

## Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running:
docker ps  # or
brew services list  # if installed via Homebrew

# Start MongoDB:
docker-compose up -d mongodb  # or
brew services start mongodb-community
```

### Backend Port Already in Use
```bash
# Change PORT in backend/.env:
PORT=5001

# Or kill the process:
lsof -ti:5000 | xargs kill -9
```

### Frontend Build Errors
```bash
# Clear cache and reinstall:
rm -rf node_modules package-lock.json
npm install
```

### "Cannot find module" Errors
```bash
# Backend:
cd backend
npm install

# Frontend:
cd ..
npm install
```

### API Key Not Working
- Verify the key is correct (no extra spaces)
- Check if the key has billing enabled
- For OpenAI: Ensure you have credits
- For Gemini: Ensure API is enabled in Google Cloud

## Environment Variables Reference

```env
# Required
OPENAI_API_KEY=sk-...              # OpenAI API key
GOOGLE_API_KEY=...                 # Google Gemini API key
JWT_SECRET=...                     # Random secret for JWT

# Optional (with defaults)
PORT=5000                          # Backend port
MONGODB_URI=mongodb://...          # MongoDB connection
CORS_ORIGIN=http://localhost:5173  # Frontend URL
MAX_TOKENS_PER_USER_DAILY=50000   # Daily token limit
RATE_LIMIT_MAX_REQUESTS=100       # Rate limit per IP
SESSION_TTL_HOURS=24              # Session expiry
```

## Development Commands

```bash
# Backend
cd backend
npm run dev      # Development with hot reload
npm run build    # Build for production
npm start        # Run production build
npm test         # Run tests

# Frontend
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Stopping Services

```bash
# Stop development servers: Ctrl+C in each terminal

# Stop Docker Compose:
docker-compose down

# Stop and remove volumes (fresh start):
docker-compose down -v
```

## Next Steps

- Read [README.md](README.md) for full documentation
- Check [IMPLEMENTATION.md](IMPLEMENTATION.md) for technical details
- Review [backend/README.md](backend/README.md) for API docs
- Explore the codebase and customize!

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review error logs in terminal
3. Verify all prerequisites are met
4. Check environment variable syntax

Happy chatting! 🤖💬
