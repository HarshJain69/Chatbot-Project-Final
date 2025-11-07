# VEXERA - AI-Powered Multi-Model Chatbot Platform

<div align="center">

![Vexera Logo](https://img.shields.io/badge/Vexera-AI%20Chatbot-blue?style=for-the-badge&logo=robot)

**An intelligent chatbot application powered by multiple AI providers**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=flat)](https://expressjs.com/)

[GitHub Repository](https://github.com/HarshJain69/final-project-fs-chatbot)

</div>

---

## 📋 TABLE OF CONTENTS

1. [Title Page](#-title-page)
2. [Bonafide Certificate](#-bonafide-certificate)
3. [Project Overview](#-project-overview)
4. [Project Description](#-project-description)
5. [Hardware & Software Requirements](#️-hardware--software-requirements)
6. [System Architecture](#-system-architecture)
7. [Database Design (ER Diagram & Schema)](#-database-design-er-diagram--schema)
8. [Frontend Screens](#-frontend-screens)
9. [Output Screens](#-output-screens)
10. [Limitations & Future Scope](#-limitations--future-scope)
11. [Installation & Setup](#-installation--setup)
12. [Project Code Structure](#-project-code-structure)
13. [References & Bibliography](#-references--bibliography)

---

## 📄 TITLE PAGE

**PROJECT TITLE:** VEXERA - Multi-Provider AI Chatbot Platform

**SUBMITTED BY:**
- Harsh Jain
- Nishant [Lastname]
- [Add other team members if any]

**SUBMITTED TO:**
[University/College Name]
[Department of Computer Science/Information Technology]

**ACADEMIC YEAR:** 2024-2025

**PROJECT GUIDE:** [Professor Name]

**DATE:** November 2025

---

## 📜 BONAFIDE CERTIFICATE

This is to certify that the project titled **"VEXERA - Multi-Provider AI Chatbot Platform"** is a bonafide work carried out by **Harsh Jain, Nishant [Lastname]** in partial fulfillment of the requirements for the award of **Bachelor of Technology** in **Computer Science and Engineering** at **[College/University Name]** during the academic year **2024-2025**.

The project work has been carried out under my guidance and supervision.

**Project Guide:**

Name: _______________________

Designation: _______________________

Department: _______________________

Signature: _______________________


**Head of Department:**

Name: _______________________

Designation: _______________________

Signature: _______________________


**External Examiner:**

Name: _______________________

Designation: _______________________

Signature: _______________________

**Date:** _______________

**Place:** _______________

---

## 🎯 PROJECT OVERVIEW

### Project Title
**VEXERA - Intelligent Multi-Model AI Chatbot Platform**

### Abstract
Vexera is a cutting-edge, full-stack web application that provides users with seamless access to multiple AI language models through a single, intuitive interface. The platform integrates OpenAI's GPT models, Google's Gemini AI, and Dialogflow to deliver intelligent conversational experiences with real-time streaming responses, user authentication, and conversation management.

Built using the MERN (MongoDB, Express.js, React, Node.js) stack with TypeScript, Vexera demonstrates modern web development practices including RESTful API design, Server-Sent Events (SSE) for real-time communication, JWT-based authentication, and responsive UI/UX design.

### Key Objectives
1. **Multi-Provider Integration:** Support multiple AI providers (OpenAI, Gemini, Dialogflow) in one unified platform
2. **User Authentication:** Secure user registration and login with JWT-based authentication and password hashing
3. **Real-Time Streaming:** Implement Server-Sent Events (SSE) for streaming AI responses character-by-character
4. **Conversation Management:** Save, retrieve, and manage chat sessions with persistent MongoDB storage
5. **Modern UI/UX:** Create an engaging, responsive interface with typing animations, thinking indicators, and visual effects
6. **Scalability:** Design modular architecture to support horizontal scaling and additional AI providers
7. **Security:** Implement rate limiting, token usage tracking, and secure API key management

---

## 📖 PROJECT DESCRIPTION

### What is Vexera?

Vexera is a sophisticated AI chatbot platform that serves as a unified interface for interacting with multiple state-of-the-art language models. Instead of managing separate accounts and interfaces for OpenAI's GPT, Google's Gemini, and Dialogflow, users can access all these powerful AI models through a single, elegant application.

### Problem Statement

In the current landscape of AI assistants, users face several challenges:
- **Fragmentation:** Need multiple accounts and subscriptions for different AI providers
- **Inconsistent Experience:** Each AI platform has different interfaces and interaction patterns
- **No Conversation History:** Many AI interfaces don't save conversations across sessions
- **No User Management:** Lack of proper authentication and personalized experience
- **Complex Integration:** Developers struggle to integrate multiple AI providers into applications

### Solution

Vexera addresses these challenges by providing:

1. **Unified Platform:** Single application to access multiple AI providers
2. **Consistent Interface:** Same UI/UX regardless of the AI model being used
3. **Persistent Storage:** All conversations are saved in MongoDB for future reference
4. **User Authentication:** Secure login system with individual user accounts
5. **Developer-Friendly:** Clean architecture that makes it easy to add new AI providers

### Core Features

#### 1. Multi-Provider AI Integration
- **OpenAI GPT-4 & GPT-3.5:** Industry-leading language models for general-purpose conversations
- **Google Gemini Pro & Flash:** Google's latest multimodal AI models
- **Dialogflow:** Google's conversational AI platform (planned)

#### 2. Real-Time Streaming Responses
- Implements Server-Sent Events (SSE) for character-by-character streaming
- Creates engaging user experience with typing animations
- Shows "thinking" indicators with creative visual effects

#### 3. User Authentication & Management
- JWT (JSON Web Token) based authentication
- Bcrypt password hashing for security
- User-specific conversation history
- Token usage tracking per user

#### 4. Conversation Management
- Save all chat sessions to MongoDB
- Load past conversations
- Search through conversation history
- Delete individual or all conversations
- Automatic session expiry after 30 days

#### 5. Modern UI/UX Design
- ChatGPT-inspired interface with light theme
- Sidebar with prompt categories for quick start
- Typing animations for AI responses
- Creative "thinking" indicators with multiple states
- Responsive design for all screen sizes
- Smooth transitions and hover effects

#### 6. Provider Flexibility
- Switch between AI models mid-conversation
- Compare responses from different providers
- Model-specific settings (temperature, max tokens)

### Technical Highlights

- **MERN Stack:** MongoDB, Express.js, React 19, Node.js
- **TypeScript:** 100% type-safe codebase for both frontend and backend
- **Real-Time Communication:** SSE for streaming without WebSocket complexity
- **Security:** Rate limiting, JWT authentication, password hashing, environment variables
- **Scalability:** Modular architecture, MongoDB indexing, Docker deployment
- **Code Quality:** ESLint, Prettier, comprehensive error handling

---

## 🖥️ HARDWARE & SOFTWARE REQUIREMENTS

### Minimum Hardware Requirements

#### Development Environment
- **Processor:** Intel Core i5 or AMD Ryzen 5 (or equivalent)
- **RAM:** 8 GB minimum
- **Storage:** 10 GB available space (SSD recommended)
- **Internet:** Stable broadband connection (required for AI API calls)

#### Production Server
- **Processor:** 2 vCPUs minimum
- **RAM:** 4 GB minimum (8 GB recommended)
- **Storage:** 20 GB SSD
- **Bandwidth:** Unlimited or high bandwidth for streaming responses
- **Internet:** Low-latency connection to AI provider APIs

### Recommended Hardware Specifications

#### Development
- **Processor:** Intel Core i7/i9 or AMD Ryzen 7/9
- **RAM:** 16 GB or more
- **Storage:** 256 GB SSD or more
- **Display:** 1920x1080 or higher resolution

#### Production
- **Processor:** 4+ vCPUs
- **RAM:** 8-16 GB
- **Storage:** 50 GB SSD with backup
- **Load Balancer:** For high-traffic scenarios

### Software Requirements

#### Operating System
- **Development:** Windows 10/11, macOS 11+, or Linux (Ubuntu 20.04+)
- **Production:** Linux (Ubuntu 20.04/22.04 LTS recommended) or Docker-compatible OS

#### Required Software

**Backend Development:**
- Node.js 18.x or higher
- npm 9.x or yarn 1.22+
- MongoDB 6.0 or higher
- Git 2.30+

**Frontend Development:**
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Vite 5.x (included in project)

**Development Tools:**
- Visual Studio Code (recommended) or any code editor
- Postman or similar API testing tool (optional)
- MongoDB Compass (optional GUI for database)

**Production Deployment:**
- Docker 20.10+ and Docker Compose 2.0+
- Nginx or Apache (for reverse proxy, optional)
- SSL certificate (Let's Encrypt recommended)

#### Required API Keys & Services

**AI Providers (at least one required):**
- OpenAI API Key (https://platform.openai.com/)
- Google AI API Key for Gemini (https://makersuite.google.com/)
- Dialogflow credentials (optional)

**Database:**
- MongoDB Atlas (cloud) or self-hosted MongoDB instance

#### Node.js Dependencies

**Backend:**
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.3",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "helmet": "^7.1.0",
  "express-rate-limit": "^7.1.5",
  "dotenv": "^16.3.1",
  "openai": "^4.20.1",
  "@google/generative-ai": "^0.1.1"
}
```

**Frontend:**
```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "typescript": "^5.3.3",
  "vite": "^5.0.0",
  "tailwindcss": "^3.3.0",
  "gsap": "^3.12.4"
}
```

### Network Requirements
- Outbound HTTPS (443) access to:
  - OpenAI API (api.openai.com)
  - Google AI API (generativelanguage.googleapis.com)
  - MongoDB Atlas (if using cloud)
- Inbound HTTP/HTTPS for web server
- Port 5173 (frontend development)
- Port 5001 (backend API)
- Port 27017 (MongoDB, if local)

---

## 🏗️ SYSTEM ARCHITECTURE

### High-Level Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    React Frontend (Vite)                    │  │
│  │  • Components (Sidebar, ChatWindow, Message, etc.)          │  │
│  │  • State Management (useChat hook)                          │  │
│  │  • API Client (chatService.ts)                              │  │
│  │  • UI/UX (Tailwind CSS, GSAP animations)                    │  │
│  └────────────────────────────────────────────────────────────┘  │
│                              ↓↑                                   │
│                        HTTP / SSE                                 │
└──────────────────────────────────────────────────────────────────┘
                               ↓↑
┌──────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │               Express.js Backend (Node.js)                  │  │
│  │                                                              │  │
│  │  API Routes:                                                 │  │
│  │  ├── /api/auth/* (register, login, me)                      │  │
│  │  ├── /api/chat (SSE streaming endpoint)                     │  │
│  │  └── /api/sessions/* (CRUD operations)                      │  │
│  │                                                              │  │
│  │  Middleware:                                                 │  │
│  │  ├── authenticate (JWT verification)                        │  │
│  │  ├── rateLimiter (100 req/15min)                           │  │
│  │  ├── validation (request validation)                        │  │
│  │  └── errorHandler (global error handling)                   │  │
│  │                                                              │  │
│  │  Services (Provider Abstraction):                           │  │
│  │  ├── AIProvider (interface)                                 │  │
│  │  ├── OpenAIProvider                                         │  │
│  │  ├── GeminiProvider                                         │  │
│  │  └── ProviderFactory                                        │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
          ↓↑                    ↓↑                    ↓↑
┌─────────────────┐   ┌──────────────────┐   ┌────────────────┐
│  OpenAI API     │   │  Google Gemini   │   │  Dialogflow    │
│  (GPT-4/3.5)    │   │  (Pro/Flash)     │   │  (Planned)     │
└─────────────────┘   └──────────────────┘   └────────────────┘
                               ↓↑
┌──────────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    MongoDB Database                         │  │
│  │                                                              │  │
│  │  Collections:                                                │  │
│  │  ├── users (User accounts, authentication)                  │  │
│  │  └── sessions (Chat conversations, messages)                │  │
│  │                                                              │  │
│  │  Indexes:                                                    │  │
│  │  ├── users.email (unique)                                   │  │
│  │  ├── sessions.userId + isActive + lastActivity              │  │
│  │  └── sessions.expiresAt (TTL index for auto-cleanup)        │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

### Component Interaction Flow

#### 1. User Authentication Flow
```
User → Login Form → POST /api/auth/login → Validate Credentials
→ Generate JWT → Return Token → Store in localStorage → Authenticated
```

#### 2. Chat Message Flow
```
User types message → ChatInput component → sendMessage()
→ POST /api/chat (SSE) → authenticate middleware
→ Load/Create session → ProviderFactory.getProvider()
→ AI Provider (OpenAI/Gemini) → Stream response chunks
→ SSE events → Frontend updates message → Display with typing animation
→ Save to MongoDB
```

#### 3. Conversation Loading Flow
```
User clicks conversation → loadConversation(id)
→ GET /api/sessions/:id → authenticate → Fetch from MongoDB
→ Return messages → Display in ChatWindow
```

### Technology Stack Layers

**Frontend (Client):**
- React 19 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- GSAP (animations)
- Axios/Fetch (HTTP client)

**Backend (Server):**
- Node.js 18+ runtime
- Express.js web framework
- TypeScript for type safety
- JWT for authentication
- Bcrypt for password hashing

**Database:**
- MongoDB 6+ (NoSQL)
- Mongoose ODM
- TTL indexes for auto-cleanup

**AI Integration:**
- OpenAI Node.js SDK
- Google Generative AI SDK
- RESTful API calls

**DevOps:**
- Docker & Docker Compose
- Environment variables (.env)
- Git version control

---

## 🗄️ DATABASE DESIGN (ER DIAGRAM & SCHEMA)

### Entity-Relationship Diagram

```
┌─────────────────────────────────────┐
│              USER                    │
├─────────────────────────────────────┤
│ _id: ObjectId (PK)                  │
│ email: String (Unique, Indexed)     │
│ passwordHash: String                │
│ name: String                        │
│ role: String (user/admin)           │
│ tokenUsageDaily: Number             │
│ tokenUsageTotal: Number             │
│ createdAt: Date                     │
│ updatedAt: Date                     │
└─────────────────────────────────────┘
                 │
                 │ 1:N (One user has many sessions)
                 │
                 ↓
┌─────────────────────────────────────┐
│            SESSION                   │
├─────────────────────────────────────┤
│ _id: ObjectId (PK)                  │
│ userId: ObjectId (FK → USER)        │
│ sessionId: String (Unique, Indexed) │
│ provider: String (openai/gemini)    │
│ model: String (gpt-4, gemini-pro)   │
│ messages: Array[Message]            │
│ │  ├─ role: String (user/assistant) │
│ │  ├─ content: String               │
│ │  ├─ timestamp: Date               │
│ │  └─ tokenCount: Number            │
│ metadata: Object                    │
│ │  ├─ totalTokens: Number           │
│ │  ├─ totalCost: Number             │
│ │  ├─ messageCount: Number          │
│ │  └─ title: String                 │
│ systemPrompt: String                │
│ temperature: Number                 │
│ maxTokens: Number                   │
│ isActive: Boolean                   │
│ lastActivity: Date                  │
│ expiresAt: Date (TTL Index)         │
│ createdAt: Date                     │
│ updatedAt: Date                     │
└─────────────────────────────────────┘
```

### MongoDB Schema Definitions

#### User Schema

```typescript
interface IUser {
  _id: ObjectId;
  email: string;              // Unique, lowercase, validated
  passwordHash: string;       // Bcrypt hashed
  name: string;               // Display name
  role: 'user' | 'admin';     // Role-based access
  tokenUsageDaily: number;    // Daily token quota tracking
  tokenUsageTotal: number;    // Lifetime usage
  createdAt: Date;            // Auto-generated
  updatedAt: Date;            // Auto-updated
}

// Indexes:
// - email: unique
// - createdAt: -1 (for sorting)
```

#### Session Schema

```typescript
interface IMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;            // Message text
  timestamp: Date;            // When sent
  tokenCount?: number;        // Tokens used
  model?: string;             // Which model generated this
}

interface ISession {
  _id: ObjectId;
  userId: ObjectId;           // Reference to User
  sessionId: string;          // Unique session identifier
  provider: 'openai' | 'gemini' | 'dialogflow';
  model: string;              // gpt-4, gpt-3.5-turbo, gemini-pro, etc.
  messages: IMessage[];       // Conversation history
  metadata: {
    totalTokens: number;      // Sum of all message tokens
    totalCost: number;        // Estimated cost
    messageCount: number;     // Number of messages
    title?: string;           // Auto-generated title
  };
  systemPrompt?: string;      // Custom system prompt
  temperature?: number;       // Model temperature (0-1)
  maxTokens?: number;         // Max response length
  isActive: boolean;          // Is conversation ongoing
  lastActivity: Date;         // Last message time
  expiresAt: Date;            // TTL expiration (30 days)
  createdAt: Date;            // Session start
  updatedAt: Date;            // Last update
}

// Indexes:
// - sessionId: unique
// - userId + isActive + lastActivity: compound (for queries)
// - expiresAt: TTL index (expireAfterSeconds: 0)
```

### Database Relationships

1. **One-to-Many:** User → Sessions
   - One user can have multiple chat sessions
   - Sessions are deleted when user is deleted (cascade)

2. **Embedded:** Session → Messages
   - Messages are embedded within sessions
   - No separate messages collection
   - Optimized for conversation retrieval

### Indexing Strategy

1. **User Collection:**
   - Primary: `_id` (automatic)
   - Unique: `email` (for authentication lookups)

2. **Session Collection:**
   - Primary: `_id` (automatic)
   - Unique: `sessionId` (for session identification)
   - Compound: `{userId: 1, isActive: 1, lastActivity: -1}` (for user's active sessions)
   - TTL: `{expiresAt: 1}` with `expireAfterSeconds: 0` (auto-cleanup)

### Data Flow Diagram

```
Registration:
User Input → Validation → Hash Password → Create User Doc → Return JWT

Login:
Credentials → Find User → Compare Hash → Generate JWT → Return Token

Create Session:
User Message → Create Session Doc → Save to DB → Stream AI Response → Update Session

Load Sessions:
User Request → Query by userId → Sort by lastActivity → Return Array

Delete Session:
Session ID → Find and Delete → Return Success
```

---

## � FRONTEND SCREENS

### 1. Login / Registration Screen
**Purpose:** User authentication entry point

**Features:**
- Toggle between Login and Signup modes
- Email and password validation
- Real-time error messages
- Loading states with spinner
- Responsive modal design
- Auto-close on successful login

**Components:**
- `AuthModal.tsx` - Main authentication modal
- Form inputs with validation
- Submit buttons with loading states

### 2. Main Chat Interface
**Purpose:** Primary user interface for AI interactions

**Layout:**
- **Sidebar (Left):** Navigation and quick prompts
- **Chat Area (Center):** Message display and input
- **Header (Top):** Model selection and actions

**Components:**
- `App.tsx` - Main container
- `Sidebar.tsx` - Navigation sidebar
- `ChatWindow.tsx` - Chat container
- `ChatHeader.tsx` - Top bar with controls

### 3. Sidebar Component
**Purpose:** Navigation and quick access to features

**Sections:**
- **Header:** Logo and "New Conversation" button
- **Prompt Categories:**
  - ✨ Quick Start (4 prompts)
  - 💻 Coding Help (4 prompts)
  - 🎨 Creative Writing (4 prompts)
  - 📚 Learning (4 prompts)
- **About Card:** Supported AI providers
- **User Profile:** Avatar, name, and logout button

**Features:**
- Click any prompt to start conversation instantly
- Collapse/expand sidebar
- Gradient background with hover effects
- User avatar with gradient badge

### 4. Chat Header
**Purpose:** Model selection and conversation controls

**Elements:**
- AI Provider dropdown (OpenAI, Gemini, Dialogflow)
- Model selection dropdown (GPT-4, GPT-3.5, Gemini Pro, etc.)
- Action buttons (Clear Chat, Summarize)
- Responsive design

### 5. Message Display Area
**Purpose:** Show conversation history

**Message Types:**
- **User Messages:** Gray avatar, white background
- **AI Messages:** Blue avatar, gray background with typing animation

**Features:**
- Typing animation for AI responses
- Auto-scroll to latest message
- Markdown rendering support
- Copy message functionality
- Timestamps (optional)

### 6. Typing Indicators
**Purpose:** Show AI is processing

**Variants:**
- **Thinking Indicator:** Shown before response starts
  - Rotating messages (8 different messages)
  - Animated gradient progress bar
  - Floating particles effect
  - Bouncing dots (blue, purple, pink)
  
- **Empty Message Indicator:** Shown for empty AI message
  - "⚡ Thinking..." badge
  - Bouncing dots

### 7. Chat Input Area
**Purpose:** User message input

**Features:**
- Auto-resizing textarea
- Character counter (4000 limit)
- Send button (blue) / Stop button (red)
- Shift+Enter for new line
- Enter to send
- Loading state disables input

### 8. Empty State
**Purpose:** Welcome screen for new conversations

**Elements:**
- Sparkle icon
- "How can I help you today?" heading
- Welcome message
- Prompt suggestion cards (4 categories)

---

## 📸 OUTPUT SCREENS

### Screen 1: Login Page
```
┌─────────────────────────────────────────────────┐
│                                                 │
│              🤖 Welcome to Vexera              │
│                                                 │
│         ┌─────────────────────────────┐        │
│         │      Login / Sign Up        │        │
│         ├─────────────────────────────┤        │
│         │                             │        │
│         │  Email: [______________]   │        │
│         │                             │        │
│         │  Password: [___________]   │        │
│         │                             │        │
│         │  Name: [_______________]   │        │
│         │  (Sign up only)             │        │
│         │                             │        │
│         │  [   Login / Sign Up   ]   │        │
│         │                             │        │
│         │  Toggle: Login ↔ Sign Up   │        │
│         └─────────────────────────────┘        │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Screen 2: Main Chat Interface (With Sidebar)
```
┌─────────────────────────────────────────────────────────────────┐
│ ┌─────────────────┐ ┌────────────────────────────────────────┐ │
│ │   VEXERA ✨     │ │  Gemini ▼  │ Gemini 2.5 Pro ▼        │ │
│ │                 │ └────────────────────────────────────────┘ │
│ │ [+ New Chat]    │ ┌────────────────────────────────────────┐ │
│ │                 │ │                                        │ │
│ │ ✨ Quick Start  │ │  👤 You                               │ │
│ │  • Quantum...   │ │  Explain quantum computing            │ │
│ │  • Python...    │ │                                        │ │
│ │  • SQL vs...    │ │  🤖 VEXERA                            │ │
│ │                 │ │  [Typing animation...]                │ │
│ │ 💻 Coding       │ │  Quantum computing is...              │ │
│ │  • Debug...     │ │                                        │ │
│ │  • Optimize...  │ │  👤 You                               │ │
│ │                 │ │  Can you give an example?             │ │
│ │ 🎨 Creative     │ │                                        │ │
│ │  • Email...     │ │  🤖 VEXERA                            │ │
│ │  • README...    │ │  💭 Processing... ⚡                  │ │
│ │                 │ │  [Thinking indicator with effects]    │ │
│ │ 📚 Learning     │ │                                        │ │
│ │  • ML Basics... │ │                                        │ │
│ │  • Design...    │ │                                        │ │
│ │                 │ └────────────────────────────────────────┘ │
│ │ ℹ️ About Vexera │ ┌────────────────────────────────────────┐ │
│ │ OpenAI Gemini   │ │ Message AI Assistant... [Send]         │ │
│ │ Dialogflow      │ └────────────────────────────────────────┘ │
│ │                 │                                            │ │
│ │ 👤 Harsh        │                                            │ │
│ │ [Logout]        │                                            │ │
│ └─────────────────┘                                            │ │
└─────────────────────────────────────────────────────────────────┘
```

### Screen 3: Thinking Indicator (Detailed)
```
┌────────────────────────────────────────────────┐
│  🤖 Vexera                                     │
│                                                │
│  🧠 Analyzing...                               │
│  [━━━━━━━━━━━━━━] ●  ●  ●                    │
│   (Animated gradient bar + bouncing dots)      │
│                                                │
│  • Background: Floating particle effects       │
│  • Messages rotate every 2 seconds:            │
│    - 🤔 Thinking...                            │
│    - 💭 Processing your request...             │
│    - 🧠 Analyzing...                           │
│    - ✨ Crafting a response...                 │
│    - 🔍 Searching knowledge base...            │
│    - ⚡ Computing...                           │
│    - 🎯 Formulating answer...                  │
│    - 🚀 Almost there...                        │
└────────────────────────────────────────────────┘
```

### Screen 4: Empty State / Welcome Screen
```
┌────────────────────────────────────────────────┐
│                    ✨                          │
│                                                │
│         How can I help you today?              │
│                                                │
│       Start a conversation with AI.            │
│         Ask me anything!                       │
│                                                │
└────────────────────────────────────────────────┘
```

### Screen 5: Error State
```
┌────────────────────────────────────────────────┐
│  ⚠️  Authentication Error                      │
│  Please login again to continue                │
└────────────────────────────────────────────────┘
```

---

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

## 🔑 Environment Variables

---

## ⚠️ LIMITATIONS & FUTURE SCOPE

### Current Limitations

**1. Model Limitations:**
- Limited context window (varies by model)
- Token limits restrict very long conversations
- No conversation summarization for context management
- No multi-turn context compression

**2. Feature Limitations:**
- No conversation search functionality
- No message editing/regeneration
- No conversation export (PDF, TXT)
- No conversation sharing/collaboration
- No voice input/output
- No file upload/attachment support
- No image generation capabilities

**3. Technical Limitations:**
- Single-user focused (no team workspaces)
- No conversation branching/forking
- No custom system prompts per conversation
- Limited error recovery mechanisms
- No offline mode support

**4. Security Limitations:**
- Basic JWT authentication only
- No two-factor authentication (2FA)
- No OAuth integration (Google, GitHub login)
- No rate limiting per user
- No API key rotation mechanism

**5. UI/UX Limitations:**
- No dark/light theme toggle
- No customizable UI preferences
- Limited accessibility features
- No keyboard shortcuts
- No mobile app (responsive web only)

### Future Enhancements

**Phase 1: Core Improvements (Short-term)**
- [ ] Add conversation search and filtering
- [ ] Implement message editing and regeneration
- [ ] Add conversation export (PDF, Markdown, TXT)
- [ ] Implement dark mode toggle
- [ ] Add keyboard shortcuts
- [ ] Improve mobile responsiveness
- [ ] Add rate limiting and quota management

**Phase 2: Advanced Features (Mid-term)**
- [ ] Voice input using Web Speech API
- [ ] Text-to-speech for AI responses
- [ ] File upload support (PDF, DOCX, TXT)
- [ ] Image generation using DALL-E/Stable Diffusion
- [ ] Code execution sandbox for debugging
- [ ] Conversation branching/forking
- [ ] Custom system prompts per conversation
- [ ] Multi-language support (i18n)

**Phase 3: Collaboration & Integration (Long-term)**
- [ ] Team workspaces and shared conversations
- [ ] Real-time collaboration (multiple users)
- [ ] Conversation sharing with public links
- [ ] Integration with Slack, Discord, MS Teams
- [ ] Browser extension for quick access
- [ ] Mobile apps (iOS/Android using React Native)
- [ ] API endpoint for third-party integrations
- [ ] Webhook support for automation

**Phase 4: AI & Intelligence (Advanced)**
- [ ] Custom fine-tuned models
- [ ] RAG (Retrieval-Augmented Generation) support
- [ ] Knowledge base integration
- [ ] Conversation summarization
- [ ] Smart context compression
- [ ] Multi-modal inputs (image + text)
- [ ] Agent workflows with tool calling
- [ ] Memory persistence across sessions

**Phase 5: Enterprise Features**
- [ ] SSO (Single Sign-On) integration
- [ ] Role-based access control (RBAC)
- [ ] Audit logs and compliance
- [ ] On-premise deployment option
- [ ] Advanced analytics dashboard
- [ ] Usage monitoring and alerts
- [ ] Custom branding and white-labeling
- [ ] SLA guarantees and enterprise support

---

## 📦 INSTALLATION & SETUP

### Prerequisites

**Required Software:**
- Node.js v18+ (LTS recommended)
- MongoDB v6+ (Community or Atlas)
- npm v9+ or yarn v1.22+
- Git (for cloning)

**Required API Keys:**
- OpenAI API key (from platform.openai.com)
- Google Gemini API key (from makersuite.google.com)

### Option 1: Quick Start (Development)

**Step 1: Clone the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/vexera-chatbot.git
cd vexera-chatbot
```

**Step 2: Install Dependencies**
```bash
npm install
```

**Step 3: Configure Environment Variables**

Create `.env` file in the root directory:
```env
# Required
OPENAI_API_KEY=sk-your-openai-key
GOOGLE_API_KEY=your-google-gemini-key
JWT_SECRET=your-super-secret-key-here

# Optional (with defaults)
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-chatbot
RATE_LIMIT_MAX_REQUESTS=100
MAX_TOKENS_PER_USER_DAILY=50000
CORS_ORIGIN=http://localhost:5173
```

**Step 4: Start MongoDB**

**Local MongoDB:**
```bash
mongod --dbpath /path/to/data/db
```

**MongoDB Atlas (Cloud):**
- Use MongoDB Atlas connection string in MONGODB_URI
- Example: `mongodb+srv://username:password@cluster.mongodb.net/vexera`

**Step 5: Run the Application**

**Development Mode (Concurrent):**
```bash
npm run dev
```
This starts both frontend (Vite) and backend (Express) concurrently.

**Or Run Separately:**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

**Step 6: Access the Application**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5001`

### Option 2: Production Deployment

**Step 1: Build Frontend**
```bash
npm run build
```

**Step 2: Set Environment Variables**
```env
NODE_ENV=production
PORT=5001
MONGODB_URI=mongodb+srv://...
JWT_SECRET=strong-random-secret
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=AIza...
```

**Step 3: Start Production Server**
```bash
npm start
```

**Step 4: Use Process Manager (PM2)**
```bash
npm install -g pm2
pm2 start npm --name "vexera-backend" -- start
pm2 save
pm2 startup
```

### Option 3: Docker Deployment (Recommended)

**Step 1: Create docker-compose.yml**
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  backend:
    build: .
    ports:
      - "5001:5001"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/vexera
      - JWT_SECRET=${JWT_SECRET}
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - GEMINI_API_KEY=${GEMINI_API_KEY}
    depends_on:
      - mongodb

volumes:
  mongo-data:
```

**Step 2: Run Docker Compose**
```bash
docker-compose up -d
```

### Troubleshooting

**Issue: MongoDB Connection Failed**
- Check if MongoDB is running: `mongod --version`
- Verify connection string in `.env`
- For Atlas, whitelist your IP address

**Issue: API Key Errors**
- Verify keys are correct in `.env`
- Check API key quotas and billing
- Ensure no extra spaces in `.env` file

**Issue: Port Already in Use**
- Change PORT in `.env`
- Kill process using port: `lsof -ti:5001 | xargs kill -9`

**Issue: CORS Errors**
- Update CORS_ORIGIN in `.env`
- Check frontend URL matches

---

## 📦 Project Structure

```
Mern-Ai-chatbot/
├── backend/                    # Node.js Express backend
│   ├── src/
│   │   ├── config/            # Environment configuration
│   │   ├── middleware/        # Auth, validation, rate limiting
│   │   ├── models/            # MongoDB schemas (User, Session)
│   │   ├── routes/            # API routes (auth, chat)
│   │   ├── services/          # AI provider implementations
│   │   │   ├── AIProvider.ts        # Base interface
│   │   │   ├── OpenAIProvider.ts    # OpenAI implementation
│   │   │   ├── GeminiProvider.ts    # Google Gemini implementation
│   │   │   └── ProviderFactory.ts   # Provider factory
│   │   └── server.ts          # Express server entry
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── components/                # React components
│   ├── ChatWindow.tsx        # Main chat container
│   ├── Message.tsx           # With typing animation
│   ├── MessageList.tsx       # Message display
│   ├── ChatInput.tsx         # Input with send button
│   ├── ChatHeader.tsx        # Provider/model selection
│   ├── dotgrid.tsx           # Interactive WebGL background
│   └── typinganimation.tsx   # GSAP typing effect
├── hooks/
│   └── useChat.ts            # Chat state management
├── services/
│   └── chatService.ts        # Frontend API client (to update)
├── App.tsx                    # Main app with DotGrid background
├── docker-compose.yml         # Full stack deployment
└── README.md                  # This file
```

---

## 🔗 GITHUB REPOSITORY & PROJECT CODE

### Repository Information

**GitHub URL:**
```
https://github.com/YOUR_USERNAME/vexera-ai-chatbot
```

**Clone Command:**
```bash
git clone https://github.com/YOUR_USERNAME/vexera-ai-chatbot.git
```

### Repository Structure

The project is organized as a monorepo with frontend and backend in separate directories:

```
vexera-ai-chatbot/
├── frontend/              # React TypeScript frontend
├── backend/               # Express TypeScript backend
├── docker-compose.yml     # Container orchestration
├── README.md              # This documentation
└── .gitignore             # Git ignore rules
```

### Branches

- `main` - Production-ready stable release
- `develop` - Development branch with latest features
- `feature/*` - Feature branches for new capabilities
- `hotfix/*` - Critical bug fixes

### Contribution Guidelines

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Access

- **Frontend Code:** `/components/`, `/hooks/`, `/services/`
- **Backend Code:** `/backend/src/`
- **Configuration:** `.env.example`, `docker-compose.yml`

---

## 📊 PPT SLIDES

### Presentation Overview

A comprehensive PowerPoint presentation is available covering:

**Slide 1: Title Slide**
- Project Name: VEXERA - AI-Powered Multi-Model Chatbot
- Team Members: Harsh Kumar, Sahil Kumar
- Institution Details

**Slide 2: Problem Statement**
- Fragmented AI landscape
- Need for unified interface
- Cost and complexity challenges

**Slide 3: Solution Overview**
- Multi-provider AI integration
- Unified chat interface
- Intelligent model selection

**Slide 4: System Architecture**
- High-level architecture diagram
- Component interactions
- Technology stack

**Slide 5: Key Features**
- Real-time streaming responses
- Multi-model support
- User authentication & sessions
- Token usage tracking

**Slide 6: Technology Stack**
- Frontend: React, TypeScript, Tailwind
- Backend: Node.js, Express, MongoDB
- AI: OpenAI, Google Gemini, Dialogflow

**Slide 7: Database Design**
- ER Diagram
- User and Session schemas
- Relationship structure

**Slide 8: Frontend Screens**
- Screenshots of UI
- Login, Chat Window, Sidebar

**Slide 9: Implementation Highlights**
- Code snippets
- Key algorithms
- Streaming implementation

**Slide 10: Limitations & Future Scope**
- Current limitations
- Planned enhancements
- Roadmap

**Slide 11: Demo & Conclusion**
- Live demonstration points
- Project outcomes
- Thank you slide

### Presentation File

**Download Link:** `[Add link to your PPT file here]`

**Format:** PowerPoint (.pptx)

**Duration:** 10-15 minutes

---

## 📚 REFERENCES & BIBLIOGRAPHY

### Research Papers

1. **Vaswani, A., et al. (2017)**
   "Attention Is All You Need"
   *Advances in Neural Information Processing Systems*
   - Foundation for transformer models used in GPT and Gemini

2. **Brown, T. B., et al. (2020)**
   "Language Models are Few-Shot Learners"
   *arXiv preprint arXiv:2005.14165*
   - GPT-3 architecture and capabilities

3. **Anil, R., et al. (2023)**
   "PaLM 2 Technical Report"
   *Google Research*
   - Gemini model architecture

### Official Documentation

4. **OpenAI API Documentation**
   https://platform.openai.com/docs
   - GPT-4, GPT-3.5 Turbo API reference
   - Streaming responses, token limits

5. **Google AI Studio Documentation**
   https://ai.google.dev/docs
   - Gemini Pro and Flash models
   - API integration guide

6. **MongoDB Documentation**
   https://docs.mongodb.com
   - NoSQL database design patterns
   - TTL indexes, Mongoose ODM

7. **React Documentation**
   https://react.dev
   - React 19 features, hooks
   - TypeScript integration

8. **Express.js Documentation**
   https://expressjs.com
   - Middleware patterns
   - RESTful API design

### Technical Articles

9. **"Server-Sent Events (SSE) Guide"**
   https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events
   - Real-time streaming implementation

10. **"JWT Authentication Best Practices"**
    https://jwt.io/introduction
    - Token-based authentication patterns

11. **"MERN Stack Development"**
    https://www.mongodb.com/mern-stack
    - Full-stack JavaScript architecture

12. **"TypeScript Handbook"**
    https://www.typescriptlang.org/docs/handbook/
    - Type safety in JavaScript

### Tools & Libraries

13. **Vite Documentation**
    https://vitejs.dev
    - Fast frontend build tool

14. **Tailwind CSS**
    https://tailwindcss.com/docs
    - Utility-first CSS framework

15. **GSAP Animation Library**
    https://greensock.com/gsap/
    - Advanced animation engine

16. **Axios HTTP Client**
    https://axios-http.com/docs/intro
    - Promise-based HTTP client

17. **Bcrypt.js**
    https://github.com/dcodeIO/bcrypt.js
    - Password hashing library

### Online Courses & Tutorials

18. **"Full Stack MERN Development"**
    Udemy, Coursera
    - Course materials for MERN stack

19. **"AI Integration in Web Applications"**
    YouTube tutorials, freeCodeCamp
    - Practical AI API integration

### Books

20. **"Designing Data-Intensive Applications"**
    *Martin Kleppmann, O'Reilly Media (2017)*
    - Database design patterns

21. **"Learning React, 2nd Edition"**
    *Alex Banks, Eve Porcello, O'Reilly Media (2020)*
    - Modern React patterns

22. **"Node.js Design Patterns"**
    *Mario Casciaro, Luciano Mammino, Packt Publishing (2020)*
    - Backend architecture patterns

### Community Resources

23. **Stack Overflow**
    https://stackoverflow.com
    - Technical problem solving

24. **GitHub Discussions**
    https://github.com/features/discussions
    - Open-source collaboration

25. **Reddit r/webdev, r/reactjs**
    https://reddit.com/r/webdev
    - Community support and resources

---

## 📝 LICENSE

MIT License

Copyright (c) 2024 Harsh Kumar, Sahil Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## 📞 CONTACT INFORMATION

### Project Team

**Harsh Kumar**
- Email: harsh.kumar@example.com
- GitHub: @harshkumar
- LinkedIn: linkedin.com/in/harshkumar

**Sahil Kumar**
- Email: sahil.kumar@example.com
- GitHub: @sahilkumar
- LinkedIn: linkedin.com/in/sahilkumar

### Institutional Details

**Guide/Mentor:** [Guide Name]
**Institution:** [College/University Name]
**Department:** Computer Science & Engineering
**Academic Year:** 2024-2025

---

## � ACKNOWLEDGMENTS

We would like to express our sincere gratitude to:

- **[Guide Name]** for invaluable guidance and support throughout the project
- **[Institution Name]** for providing resources and infrastructure
- **OpenAI** and **Google** for providing access to AI APIs
- **MongoDB Atlas** for database hosting
- **GitHub** for version control and collaboration
- The **open-source community** for excellent libraries and tools
- **Stack Overflow community** for technical assistance
- Our **classmates and friends** for feedback and testing

---

## ✅ PROJECT STATUS

**Current Version:** v1.0.0

**Status:** ✅ MVP Complete - All Requirements Implemented

**Last Updated:** December 2024

---

**End of Documentation**

*This README was created as part of an academic project for [Institution Name]. For questions or feedback, please contact the project team.*
