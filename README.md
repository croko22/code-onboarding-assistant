# Code Onboarding Assistant 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

An AI-powered tool that helps junior developers understand unfamiliar codebases in minutes. Built for the IBM Bob Dev Day Hackathon.

**🎯 Turn idea into impact faster** - Reduce onboarding time from days to minutes.

## Problem Statement

Junior developers waste hours (sometimes days) trying to understand new codebases before they can contribute. Senior developers get interrupted constantly answering the same orientation questions. This tool eliminates that friction.

## Features

### 1. 📊 Repository Overview
- Paste any public GitHub repo URL
- Get instant analysis of:
  - What the project does
  - Tech stack and dependencies
  - How to run it locally
  - Folder structure explanation
  - Entry points

### 2. 💬 Natural Language Q&A
- Ask questions in plain English
- Get answers with specific file references
- Examples:
  - "Where is authentication handled?"
  - "How does the payment flow work?"
  - "What happens when a user submits the login form?"

### 3. ⚠️ Danger Zones
- Identifies high-risk files that juniors should avoid modifying
- Explains why each area is dangerous
- Provides guidance on what to do instead

## Tech Stack

### Backend
- **Node.js** + **Express** - REST API server
- **Axios** - HTTP client for GitHub API
- **Multiple AI Providers** - Choose from Claude, Gemini, or NVIDIA

### Frontend
- **React** + **Vite** - Fast, modern UI
- **Tailwind CSS v4** - Modern utility-first styling with glassmorphism
- **Axios** - API communication

## Prerequisites

- **Node.js** 18+ and npm
- **AI API Key** (choose one):
  - **Claude** (Anthropic) - [Get one here](https://console.anthropic.com/)
  - **Gemini** (Google) - [Get one here](https://makersuite.google.com/app/apikey)
  - **NVIDIA NIM** - [Get one here](https://build.nvidia.com/)
- **GitHub Token** (optional, for higher rate limits) - [Create one here](https://github.com/settings/tokens)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd code-onboarding-assistant
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
# AI Provider Configuration
# Options: claude, gemini, nvidia
AI_PROVIDER=gemini

# Claude API Configuration (if using Claude)
CLAUDE_API_KEY=sk-ant-xxxxxxxxxxxxx
CLAUDE_MODEL=claude-3-5-sonnet-20241022

# Google Gemini API Configuration (if using Gemini)
GEMINI_API_KEY=xxxxxxxxxxxxx
GEMINI_MODEL=gemini-1.5-pro

# NVIDIA NIM API Configuration (if using NVIDIA)
NVIDIA_API_KEY=nvapi-xxxxxxxxxxxxx
NVIDIA_MODEL=meta/llama-3.1-405b-instruct

# Optional: GitHub token for higher rate limits
GITHUB_TOKEN=ghp_xxxxxxxxxxxxx

# Server configuration (defaults shown)
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_URL=http://localhost:3001
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:3001`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## AI Provider Options

### Claude (Anthropic)
- **Best for**: High-quality, detailed analysis
- **Cost**: Pay-per-use
- **Setup**: Set `AI_PROVIDER=claude` and add `CLAUDE_API_KEY`

### Gemini (Google)
- **Best for**: Free tier available, good performance
- **Cost**: Free tier + pay-per-use
- **Setup**: Set `AI_PROVIDER=gemini` and add `GEMINI_API_KEY`

### NVIDIA NIM
- **Best for**: Open-source models, flexible deployment
- **Cost**: Free tier available
- **Setup**: Set `AI_PROVIDER=nvidia` and add `NVIDIA_API_KEY`

## Usage

1. **Open your browser** to `http://localhost:5173`

2. **Enter a GitHub repository URL**
   - Example: `https://github.com/facebook/react`
   - Click "Analyze Repository"

3. **Explore the Overview**
   - Read the project summary
   - Check the tech stack
   - Review how to run it locally
   - Understand the folder structure

4. **Ask Questions**
   - Switch to the "Ask Questions" tab
   - Type your question in plain English
   - Get answers with file references

5. **Check Danger Zones**
   - Switch to the "Danger Zones" tab
   - See which files require extra caution
   - Learn what to do instead of modifying them directly

## Example Repositories to Try

- **React**: `https://github.com/facebook/react`
- **Express**: `https://github.com/expressjs/express`
- **Vue**: `https://github.com/vuejs/vue`
- **Next.js**: `https://github.com/vercel/next.js`

## API Endpoints

### POST `/api/analyze`
Analyzes a GitHub repository and returns an overview.

**Request:**
```json
{
  "repoUrl": "https://github.com/owner/repo"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "owner": "owner",
    "repo": "repo",
    "overview": {
      "summary": "...",
      "techStack": [...],
      "dependencies": [...],
      "howToRun": "...",
      "folderStructure": [...],
      "entryPoints": [...]
    },
    "fileCount": 1234,
    "analyzedFiles": 15
  }
}
```

### POST `/api/ask`
Answers a question about the repository.

**Request:**
```json
{
  "repoUrl": "https://github.com/owner/repo",
  "question": "Where is authentication handled?",
  "fileTree": [...],
  "existingFiles": {...}
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "question": "...",
    "answer": "...",
    "fileReferences": [...],
    "explanation": "..."
  }
}
```

### POST `/api/dangers`
Identifies danger zones in the repository.

**Request:**
```json
{
  "owner": "owner",
  "repo": "repo",
  "fileTree": [...],
  "files": {...}
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "dangerZones": [
      {
        "file": "path/to/file",
        "riskLevel": "High",
        "reason": "...",
        "whatToDoInstead": "..."
      }
    ],
    "count": 3
  }
}
```

## Project Structure

```
code-onboarding-assistant/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── analyze.js      # Repository analysis endpoint
│   │   │   ├── ask.js          # Q&A endpoint
│   │   │   └── dangers.js      # Danger zones endpoint
│   │   └── services/
│   │       ├── githubService.js # GitHub API integration
│   │       └── aiService.js     # Multi-provider AI integration
│   ├── server.js               # Express server entry point
│   ├── package.json
│   └── .env                    # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── RepoInput.jsx   # URL input form
    │   │   ├── Overview.jsx    # Repository overview display
    │   │   ├── QAPanel.jsx     # Q&A interface
    │   │   └── DangerZones.jsx # Danger zones display
    │   ├── App.jsx             # Main application component
    │   └── main.jsx            # React entry point
    ├── package.json
    └── .env                    # Environment variables (optional)
```

## Configuration

### Backend Environment Variables

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `AI_PROVIDER` | ✅ Yes | AI provider to use (claude, gemini, nvidia) | claude |
| `CLAUDE_API_KEY` | ⚠️ If using Claude | Anthropic API key | - |
| `GEMINI_API_KEY` | ⚠️ If using Gemini | Google Gemini API key | - |
| `NVIDIA_API_KEY` | ⚠️ If using NVIDIA | NVIDIA NIM API key | - |
| `GITHUB_TOKEN` | ❌ No | GitHub personal access token | - |
| `PORT` | ❌ No | Server port | 3001 |
| `NODE_ENV` | ❌ No | Environment mode | development |
| `FRONTEND_URL` | ❌ No | Frontend URL for CORS | http://localhost:5173 |

### Frontend Environment Variables

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `VITE_API_URL` | ❌ No | Backend API URL | http://localhost:3001 |

## Troubleshooting

### Backend won't start
- Check that you have a valid API key for your chosen AI provider
- Ensure `AI_PROVIDER` matches the provider you have an API key for
- Ensure port 3001 is not already in use
- Run `npm install` again if dependencies are missing

### Frontend can't connect to backend
- Verify the backend is running on port 3001
- Check CORS settings in `backend/server.js`
- Ensure `VITE_API_URL` matches your backend URL

### GitHub API rate limit errors
- Add a `GITHUB_TOKEN` to your backend `.env` file
- This increases your rate limit from 60 to 5000 requests/hour

### AI responses are slow or timing out
- AI APIs can take 10-30 seconds for complex repositories
- Try with smaller repositories first
- Consider switching to a faster AI provider

## MVP Scope

This is an MVP (Minimum Viable Product) with the following intentional limitations:

- ✅ Public repositories only
- ✅ No user accounts or authentication
- ✅ No session persistence (refresh = start over)
- ✅ GitHub only (no GitLab, Bitbucket, etc.)
- ✅ No real-time streaming responses
- ✅ Desktop-focused UI (not mobile-optimized)

## Future Enhancements

- 🔐 Support for private repositories
- 💾 Save analysis history
- 🔄 Real-time streaming responses
- 📱 Mobile-responsive design
- 🎨 Code syntax highlighting in responses
- 🔗 Direct links to GitHub files
- 📊 Visual dependency graphs
- 🤝 Multi-user collaboration features
- 🌐 Support for more AI providers

## License

MIT

## Contributing

This project was built for the IBM Bob Dev Day Hackathon. Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ for the IBM Bob Dev Day Hackathon