import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import analyzeRouter from './src/routes/analyze.js';
import askRouter from './src/routes/ask.js';
import dangersRouter from './src/routes/dangers.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'code-onboarding-backend'
  });
});

// API Routes
app.use('/api/analyze', analyzeRouter);
app.use('/api/ask', askRouter);
app.use('/api/dangers', dangersRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Code Onboarding Backend running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Frontend URL: ${FRONTEND_URL}`);
  console.log(`🔑 GitHub Token: ${process.env.GITHUB_TOKEN ? 'Configured' : 'Not configured (using unauthenticated requests)'}`);
  console.log(`🤖 AI API: ${process.env.AI_API_KEY ? 'Configured' : 'NOT CONFIGURED - Required!'}`);
});

export default app;
