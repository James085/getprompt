import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';
import mongoose from 'mongoose';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/getprompt', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Mongoose Schema for prompts
const promptSchema = new mongoose.Schema({
  originalPrompt: {
    type: String,
    required: true,
  },
  improvedPrompt: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
    default: 'anonymous',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Prompt = mongoose.model('Prompt', promptSchema);

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api/', limiter);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'GetPrompt API is running' });
});

// Main prompt improvement endpoint
app.post('/api/improve', async (req, res) => {
  try {
    const { userPrompt, tone = 'simple', userId = 'anonymous' } = req.body;

    if (!userPrompt || userPrompt.trim().length === 0) {
      return res.status(400).json({ 
        error: 'userPrompt is required and cannot be empty' 
      });
    }

    if (userPrompt.length > 500) {
      return res.status(400).json({ 
        error: 'Prompt too long. Maximum 500 characters allowed.' 
      });
    }

    // Define tone-specific instructions
    const toneInstructions = {
      simple: "You are a helpful assistant who specializes in making complex topics easy to understand. Create prompts that are clear, beginner-friendly, and use simple language.",
      expert: "You are an expert consultant who creates detailed, technical prompts. Include specific terminology, ask for comprehensive analysis, and request detailed examples.",
      fun: "You are a creative teacher who makes learning enjoyable. Create engaging prompts that use analogies, humor, and interactive elements.",
      professional: "You are a business consultant who creates formal, structured prompts. Focus on actionable insights, professional language, and business-appropriate tone.",
      creative: "You are a creative director who thinks outside the box. Create imaginative prompts that encourage unique perspectives and innovative thinking.",
    };

    const systemPrompt = `You are a world-class prompt engineer. Your job is to take a simple, vague, or low-quality prompt and transform it into a high-quality, specific, and effective prompt that will get excellent results from ChatGPT or other AI assistants.

${toneInstructions[tone] || toneInstructions.simple}

Guidelines for improvement:
1. Add specific context and background information
2. Define the role the AI should play (e.g., "Act as a...")
3. Specify the format or structure desired
4. Include examples if helpful
5. Add constraints or parameters to guide the response
6. Make the request clear and actionable

Transform the user's prompt while maintaining their original intent but making it much more effective.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: `Please improve this prompt: "${userPrompt}"`
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const improvedPrompt = completion.choices[0]?.message?.content?.trim();

    if (!improvedPrompt) {
      return res.status(500).json({ 
        error: 'Failed to generate improved prompt' 
      });
    }

    // Save to database
    try {
      const promptDoc = new Prompt({
        originalPrompt: userPrompt,
        improvedPrompt,
        tone,
        userId,
      });
      await promptDoc.save();
    } catch (dbError) {
      console.error('Database save error:', dbError);
      // Continue even if database save fails
    }

    res.json({
      originalPrompt: userPrompt,
      improvedPrompt,
      tone,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Error improving prompt:', error);
    
    if (error.code === 'insufficient_quota') {
      return res.status(429).json({ 
        error: 'API quota exceeded. Please try again later.' 
      });
    }
    
    if (error.code === 'rate_limit_exceeded') {
      return res.status(429).json({ 
        error: 'Rate limit exceeded. Please try again later.' 
      });
    }

    res.status(500).json({ 
      error: 'Internal server error. Please try again later.' 
    });
  }
});

// Get user's prompt history
app.get('/api/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 10 } = req.query;

    const prompts = await Prompt.find({ userId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select('-__v');

    res.json(prompts);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Get popular prompts (for inspiration)
app.get('/api/popular', async (req, res) => {
  try {
    const { limit = 5 } = req.query;

    // Get most recent prompts as "popular" - in production, you'd want proper analytics
    const prompts = await Prompt.find()
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select('originalPrompt improvedPrompt tone -_id');

    res.json(prompts);
  } catch (error) {
    console.error('Error fetching popular prompts:', error);
    res.status(500).json({ error: 'Failed to fetch popular prompts' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 GetPrompt server running on port ${PORT}`);
  console.log(`📱 Health check: http://localhost:${PORT}/api/health`);
});