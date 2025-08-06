# 🚀 GetPrompt - AI-Powered Prompt Enhancer

Transform vague prompts into powerful, specific instructions that get amazing results from AI assistants.

![GetPrompt Preview](https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)

## 🎯 What is GetPrompt?

GetPrompt takes your simple, vague prompts and transforms them into well-structured, specific, and high-quality prompts that work excellently with ChatGPT and other LLMs.

**Example Transformation:**
- **Input:** "Tell me about rockets"
- **Output:** "Act as an aerospace engineer and explain rocket propulsion systems, including chemical rockets, ion drives, and future propulsion technologies. Include real-world examples from SpaceX, NASA, and other space agencies. Make it engaging for someone curious about space exploration."

## ✨ Features

### Frontend (React + Tailwind)
- 🎨 Beautiful, responsive UI with modern design
- 📝 Smart textarea with character counting
- 🎭 Multiple tone options (Simple, Expert, Fun, Professional, Creative)
- 📋 One-click copy functionality
- 📚 Example prompts for inspiration
- 📱 Fully responsive design
- ⚡ Real-time loading states and animations
- 📈 Prompt history tracking

### Backend (Node.js + Express)
- 🤖 OpenAI GPT-4 integration for prompt enhancement
- 🗄️ MongoDB for storing prompts and history
- 🔒 Security with Helmet and rate limiting
- 🌐 CORS configuration for frontend integration
- 📊 Analytics and popular prompts endpoint
- 🛡️ Error handling and input validation

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **AI:** OpenAI GPT-4 API
- **Deployment:** Vercel (Frontend), Render/Railway (Backend)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- OpenAI API key

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/getprompt.git
cd getprompt
```

### 2. Setup Frontend
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
The frontend will run at `http://localhost:3000`

### 3. Setup Backend
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

Edit `.env` with your configuration:
```env
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URI=mongodb://localhost:27017/getprompt
PORT=5000
CLIENT_URL=http://localhost:3000
```

```bash
# Start development server
npm run dev
```
The backend will run at `http://localhost:5000`

## 📋 API Endpoints

### POST `/api/improve`
Enhance a user prompt with AI.

**Request:**
```json
{
  "userPrompt": "Tell me about rockets",
  "tone": "expert",
  "userId": "user123"
}
```

**Response:**
```json
{
  "originalPrompt": "Tell me about rockets",
  "improvedPrompt": "Act as an aerospace engineer...",
  "tone": "expert",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### GET `/api/history/:userId`
Get user's prompt history.

### GET `/api/popular`
Get popular/recent prompts for inspiration.

### GET `/api/health`
Health check endpoint.

## 🌐 Deployment

### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!

Or use Vercel CLI:
```bash
npm install -g vercel
vercel --prod
```

### Backend (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repo
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables:
   - `OPENAI_API_KEY`
   - `MONGODB_URI`
   - `CLIENT_URL`

### Backend (Railway)
```bash
npm install -g @railway/cli
railway login
railway init
railway add
railway deploy
```

## 🔧 Environment Variables

### Backend (.env)
```env
# Required
OPENAI_API_KEY=your_openai_api_key
MONGODB_URI=your_mongodb_connection_string

# Optional
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com
```

## 📱 Usage Examples

### Basic Prompt Enhancement
```javascript
// Frontend API call
const response = await fetch('/api/improve', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    userPrompt: "How to cook pasta",
    tone: "professional"
  })
});

const data = await response.json();
console.log(data.improvedPrompt);
```

### Different Tones
- **Simple:** Easy to understand, beginner-friendly
- **Expert:** Technical, detailed, professional
- **Fun:** Creative, entertaining, conversational
- **Professional:** Formal, business-appropriate
- **Creative:** Imaginative, artistic, innovative

## 🔐 Security Features

- Rate limiting (100 requests per 15 minutes)
- CORS configuration
- Input validation and sanitization
- Helmet.js security headers
- Environment variable protection
- Error handling without data exposure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- Create an issue for bugs or feature requests
- Check the FAQ section
- Contact: your-email@example.com

## 🎉 Acknowledgments

- OpenAI for the GPT-4 API
- Tailwind CSS for the beautiful UI components
- Lucide React for the clean icons
- The React and Node.js communities

---

**Made with ❤️ for better AI interactions**