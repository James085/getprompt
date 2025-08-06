# 🚀 GetPrompt - System Blueprint

## 📋 Table of Contents
1. [System Overview](#system-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [User Flow](#user-flow)
4. [Technical Flow](#technical-flow)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Frontend Components](#frontend-components)
8. [Backend Services](#backend-services)
9. [Deployment Architecture](#deployment-architecture)
10. [Security & Performance](#security--performance)

---

## 🎯 System Overview

GetPrompt is a full-stack web application that transforms vague user prompts into high-quality, structured prompts optimized for AI assistants like ChatGPT.

### Core Functionality
```
Simple Prompt → AI Enhancement → Structured Prompt → Copy & Use
```

**Example:**
- **Input:** "Tell me about rockets"
- **Output:** "Act as an aerospace engineer and explain rocket propulsion systems, including chemical rockets, ion drives, and future propulsion technologies. Include real-world examples from SpaceX, NASA, and other space agencies. Make it engaging for someone curious about space exploration."

---

## 🏗️ Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   FRONTEND      │    │    BACKEND      │    │   EXTERNAL      │
│   (React)       │    │   (Node.js)     │    │   SERVICES      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ • UI Components │◄──►│ • Express API   │◄──►│ • OpenAI GPT-4  │
│ • State Mgmt    │    │ • Route Handlers│    │ • MongoDB Atlas │
│ • HTTP Client   │    │ • Middleware    │    │                 │
│ • Tailwind CSS  │    │ • Database ORM  │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    VERCEL       │    │   RENDER/       │    │   CLOUD         │
│   (Hosting)     │    │   RAILWAY       │    │  SERVICES       │
│                 │    │   (Hosting)     │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

---

## 👤 User Flow

### 1. Landing Page
```
User visits GetPrompt → Sees hero section → Views example transformations
```

### 2. Prompt Enhancement Process
```
1. User enters simple prompt in textarea
2. User selects tone (Simple/Expert/Fun/Professional/Creative)
3. User clicks "Enhance Prompt" button
4. Loading animation shows while processing
5. Enhanced prompt appears in result box
6. User can copy enhanced prompt with one click
7. Prompt is saved to history (optional)
```

### 3. History & Examples
```
User can:
- View recent prompt history
- Click to reuse previous prompts
- Browse example transformations
- Toggle between history and examples
```

---

## ⚙️ Technical Flow

### Frontend Request Flow
```javascript
// 1. User Input Capture
const [userPrompt, setUserPrompt] = useState('');
const [selectedTone, setSelectedTone] = useState('simple');

// 2. API Request
const generatePrompt = async () => {
  setIsLoading(true);
  
  const response = await fetch('/api/improve', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userPrompt,
      tone: selectedTone,
      userId: 'user123'
    })
  });
  
  const data = await response.json();
  setImprovedPrompt(data.improvedPrompt);
  setIsLoading(false);
};
```

### Backend Processing Flow
```javascript
// 1. Request Validation
app.post('/api/improve', async (req, res) => {
  const { userPrompt, tone, userId } = req.body;
  
  // Validate input
  if (!userPrompt || userPrompt.length > 500) {
    return res.status(400).json({ error: 'Invalid prompt' });
  }
  
  // 2. OpenAI API Call
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Improve: "${userPrompt}"` }
    ]
  });
  
  // 3. Database Storage
  await Prompt.create({
    originalPrompt: userPrompt,
    improvedPrompt: completion.choices[0].message.content,
    tone,
    userId
  });
  
  // 4. Response
  res.json({ improvedPrompt: completion.choices[0].message.content });
});
```

---

## 🗄️ Database Schema

### MongoDB Collections

#### Prompts Collection
```javascript
{
  _id: ObjectId,
  originalPrompt: String,     // User's input prompt
  improvedPrompt: String,     // AI-enhanced prompt
  tone: String,              // Selected tone (simple/expert/fun/etc)
  userId: String,            // User identifier
  createdAt: Date,           // Timestamp
  metadata: {
    promptLength: Number,     // Original prompt length
    improvementRatio: Number, // Enhancement ratio
    apiResponseTime: Number   // Processing time
  }
}
```

#### Users Collection (Optional)
```javascript
{
  _id: ObjectId,
  userId: String,
  email: String,
  promptCount: Number,
  createdAt: Date,
  lastActive: Date
}
```

---

## 🔌 API Endpoints

### Core Endpoints

#### POST `/api/improve`
**Purpose:** Enhance user prompt with AI
```javascript
// Request
{
  "userPrompt": "Tell me about rockets",
  "tone": "expert",
  "userId": "user123"
}

// Response
{
  "originalPrompt": "Tell me about rockets",
  "improvedPrompt": "Act as an aerospace engineer...",
  "tone": "expert",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

#### GET `/api/history/:userId`
**Purpose:** Get user's prompt history
```javascript
// Response
[
  {
    "_id": "...",
    "originalPrompt": "Tell me about rockets",
    "improvedPrompt": "Act as an aerospace engineer...",
    "tone": "expert",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### GET `/api/popular`
**Purpose:** Get popular/trending prompts
```javascript
// Response
[
  {
    "originalPrompt": "How to cook pasta",
    "improvedPrompt": "You are an Italian chef...",
    "tone": "professional"
  }
]
```

#### GET `/api/health`
**Purpose:** Health check
```javascript
// Response
{
  "status": "OK",
  "message": "GetPrompt API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 🧩 Frontend Components

### Component Hierarchy
```
App
├── Header
│   ├── Logo
│   └── HistoryToggle
├── HeroSection
├── MainContent
│   ├── InputSection
│   │   ├── PromptTextarea
│   │   ├── ToneSelector
│   │   └── GenerateButton
│   └── ResultSection
│       ├── EnhancedPrompt
│       └── CopyButton
├── Sidebar
│   ├── HistoryPanel
│   └── ExamplesPanel
└── FeaturesSection
```

### Key Components Detail

#### PromptTextarea
```javascript
const PromptTextarea = ({ value, onChange, maxLength = 500 }) => {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={onChange}
        placeholder="Enter your simple prompt here..."
        className="w-full h-32 p-4 border rounded-xl focus:ring-2"
        maxLength={maxLength}
      />
      <div className="absolute bottom-3 right-3 text-xs text-gray-400">
        {value.length}/{maxLength}
      </div>
    </div>
  );
};
```

#### ToneSelector
```javascript
const ToneSelector = ({ selected, onSelect }) => {
  const tones = [
    { value: 'simple', label: 'Simple & Clear' },
    { value: 'expert', label: 'Expert Level' },
    // ... more tones
  ];
  
  return (
    <div className="grid grid-cols-3 gap-3">
      {tones.map(tone => (
        <button
          key={tone.value}
          onClick={() => onSelect(tone.value)}
          className={`p-3 rounded-lg border ${
            selected === tone.value ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
          }`}
        >
          {tone.label}
        </button>
      ))}
    </div>
  );
};
```

---

## 🔧 Backend Services

### Service Architecture
```
server.js
├── Middleware
│   ├── CORS
│   ├── Rate Limiting
│   ├── Security (Helmet)
│   └── Body Parser
├── Routes
│   ├── /api/improve
│   ├── /api/history
│   ├── /api/popular
│   └── /api/health
├── Services
│   ├── OpenAI Service
│   ├── Database Service
│   └── Validation Service
└── Error Handling
```

### OpenAI Service
```javascript
class OpenAIService {
  constructor(apiKey) {
    this.openai = new OpenAI({ apiKey });
  }
  
  async enhancePrompt(userPrompt, tone) {
    const systemPrompt = this.getSystemPrompt(tone);
    
    const completion = await this.openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Improve: "${userPrompt}"` }
      ],
      max_tokens: 500,
      temperature: 0.7
    });
    
    return completion.choices[0].message.content;
  }
  
  getSystemPrompt(tone) {
    const prompts = {
      simple: "Create clear, beginner-friendly prompts...",
      expert: "Create detailed, technical prompts...",
      // ... more tone-specific prompts
    };
    
    return prompts[tone] || prompts.simple;
  }
}
```

### Database Service
```javascript
class DatabaseService {
  async savePrompt(data) {
    const prompt = new Prompt(data);
    return await prompt.save();
  }
  
  async getUserHistory(userId, limit = 10) {
    return await Prompt.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit);
  }
  
  async getPopularPrompts(limit = 5) {
    return await Prompt.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('originalPrompt improvedPrompt tone -_id');
  }
}
```

---

## 🚀 Deployment Architecture

### Frontend Deployment (Vercel)
```yaml
# vercel.json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://your-backend.render.com/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Backend Deployment (Render)
```yaml
# render.yaml
services:
  - type: web
    name: getprompt-api
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: OPENAI_API_KEY
        sync: false
      - key: MONGODB_URI
        sync: false
      - key: CLIENT_URL
        value: https://getprompt.vercel.app
```

### Environment Variables
```bash
# Backend (.env)
OPENAI_API_KEY=sk-...
MONGODB_URI=mongodb+srv://...
PORT=5000
NODE_ENV=production
CLIENT_URL=https://getprompt.vercel.app

# Frontend (.env.local)
VITE_API_URL=https://getprompt-api.render.com
```

---

## 🔐 Security & Performance

### Security Measures
```javascript
// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // requests per window
  message: 'Too many requests'
});

// Input Validation
const validatePrompt = (prompt) => {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Invalid prompt');
  }
  if (prompt.length > 500) {
    throw new Error('Prompt too long');
  }
  return prompt.trim();
};

// CORS Configuration
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

### Performance Optimizations
```javascript
// Frontend
- React.memo for component optimization
- Debounced input handling
- Lazy loading for history
- Image optimization with Pexels URLs

// Backend
- MongoDB indexing on userId and createdAt
- Response caching for popular prompts
- Connection pooling
- Compression middleware
```

### Error Handling
```javascript
// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  if (err.code === 'insufficient_quota') {
    return res.status(429).json({ 
      error: 'API quota exceeded' 
    });
  }
  
  res.status(500).json({ 
    error: 'Internal server error' 
  });
});
```

---

## 📊 Data Flow Summary

```
1. User Input → Frontend State
2. Frontend → HTTP Request → Backend API
3. Backend → Input Validation → OpenAI API
4. OpenAI → Enhanced Prompt → Backend
5. Backend → Save to MongoDB → Response to Frontend
6. Frontend → Update UI → Display Result
7. User → Copy Enhanced Prompt → Use with ChatGPT
```

This blueprint provides a complete technical overview of how GetPrompt works from user interaction to AI enhancement and data persistence.