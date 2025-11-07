# MERN AI Chatbot - Backend

A provider-agnostic AI chatbot backend supporting OpenAI, Dialogflow, and Google Gemini with Server-Sent Events (SSE) streaming, MongoDB persistence, JWT authentication, and comprehensive security features.

## 🚀 Features

- **Provider Abstraction**: Unified interface for OpenAI, Dialogflow, and Gemini
- **Streaming Responses**: Real-time token streaming via Server-Sent Events (SSE)
- **Session Management**: MongoDB-backed conversation persistence with TTL
- **Authentication**: JWT-based auth with bcrypt password hashing
- **Rate Limiting**: Per-user token limits and request rate limiting
- **Content Filtering**: Basic prompt injection and harmful content detection
- **Cost Tracking**: Token usage and cost calculation per session
- **Context Management**: Automatic context window management
- **Docker Support**: Full Docker Compose setup with MongoDB

## 📋 Prerequisites

- Node.js 18+ or Docker
- MongoDB 6+ (or use Docker Compose)
- API keys for at least one provider (OpenAI, Google Gemini, or Dialogflow)

## 🛠️ Installation

### Option 1: Local Development

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

### Option 2: Docker Compose

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys
docker-compose up -d
```

## 🔧 Configuration

Edit `.env` file with your settings:

```env
# Required
OPENAI_API_KEY=your-openai-key
GOOGLE_API_KEY=your-google-key
JWT_SECRET=your-secret-key

# Optional
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-chatbot
RATE_LIMIT_MAX_REQUESTS=100
MAX_TOKENS_PER_USER_DAILY=50000
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Chat
- `POST /api/chat` - Send message (SSE streaming)
- `GET /api/sessions` - List user sessions
- `GET /api/sessions/:id` - Get session details
- `DELETE /api/sessions/:id` - Clear session
- `POST /api/sessions/:id/summarize` - Generate summary

### System
- `GET /health` - Health check

## 📦 Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration
│   ├── middleware/     # Auth, validation, rate limiting
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API routes
│   ├── services/       # AI provider implementations
│   └── server.ts       # Express server
├── package.json
├── tsconfig.json
└── Dockerfile
```

## 🧪 Testing

```bash
npm test
npm run test:watch
```

## 📝 Example Usage

### Register & Login
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

### Chat with Streaming
```bash
curl -N -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, AI!",
    "provider": "openai",
    "model": "gpt-4o"
  }'
```

## 🔒 Security Features

- Helmet.js for HTTP headers
- Rate limiting per IP and per user
- JWT with secure secrets
- Password hashing with bcrypt
- Content filtering for prompt injection
- Token usage limits
- CORS configuration
- Input validation

## 📊 Monitoring

The backend logs:
- Request/response times
- Token usage per request
- Error traces
- Provider API calls

## 🚢 Deployment

1. Set production environment variables
2. Build: `npm run build`
3. Start: `npm start`

Or use Docker:
```bash
docker-compose up -d --build
```

## 📄 License

MIT
