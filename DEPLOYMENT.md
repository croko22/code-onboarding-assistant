# 🚀 Deployment Guide

## Pre-Deployment Checklist

Before deploying or submitting for the IBM Bob Dev Day Hackathon:

### ✅ Code Quality
- [x] All dependencies installed
- [x] No hardcoded secrets in code
- [x] Environment variables properly configured
- [x] Error handling implemented
- [x] Loading states for all async operations
- [x] .gitignore configured to exclude sensitive files

### ✅ Documentation
- [x] README.md complete with setup instructions
- [x] QUICK_START.md for fast onboarding
- [x] CONTRIBUTING.md for contributors
- [x] API endpoints documented
- [x] Environment variables documented

### ✅ Testing
- [ ] Backend setup test passes (`node backend/test-setup.js`)
- [ ] Tested with at least 3 different repositories
- [ ] All three features work (Overview, Q&A, Danger Zones)
- [ ] Error handling tested (invalid URLs, API failures)
- [ ] GitHub rate limits handled gracefully

### ✅ GitHub Repository
- [x] Git repository initialized
- [x] Initial commit created
- [ ] Repository pushed to GitHub
- [ ] Repository is public
- [ ] README displays correctly on GitHub

## Pushing to GitHub

### 1. Create GitHub Repository

Go to https://github.com/new and create a new repository:
- **Name**: `code-onboarding-assistant`
- **Description**: `AI-powered tool to help developers understand unfamiliar codebases - IBM Bob Dev Day Hackathon`
- **Visibility**: Public
- **DO NOT** initialize with README (we already have one)

### 2. Push Your Code

```bash
cd code-onboarding-assistant

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/code-onboarding-assistant.git

# Push to GitHub
git push -u origin main
```

### 3. Verify on GitHub

- Check that all files are visible
- Verify README.md displays correctly
- Ensure .env files are NOT pushed (should be in .gitignore)

## Creating a Release

### Option 1: GitHub Web Interface

1. Go to your repository on GitHub
2. Click "Releases" → "Create a new release"
3. Tag version: `v1.0.0`
4. Release title: `v1.0.0 - IBM Bob Dev Day Hackathon MVP`
5. Description:
   ```markdown
   ## Code Onboarding Assistant - MVP Release
   
   Built for the IBM Bob Dev Day Hackathon to help developers understand unfamiliar codebases faster.
   
   ### Features
   - 📊 Repository Overview - Instant analysis of any public GitHub repo
   - 💬 Natural Language Q&A - Ask questions about the codebase
   - ⚠️ Danger Zones - Identify high-risk files for junior developers
   
   ### Quick Start
   See [QUICK_START.md](QUICK_START.md) for installation instructions.
   
   ### Requirements
   - Node.js 18+
   - Anthropic API key
   
   ### Demo
   Try it with: `https://github.com/facebook/react`
   ```
6. Click "Publish release"

### Option 2: Command Line

```bash
# Create and push a tag
git tag -a v1.0.0 -m "v1.0.0 - IBM Bob Dev Day Hackathon MVP"
git push origin v1.0.0

# Then create the release on GitHub web interface
```

## Hackathon Submission

### What to Include in Your Submission

1. **GitHub Repository URL**
   - Make sure it's public
   - Include the release tag (v1.0.0)

2. **Demo Video** (if required)
   - Show the three main features
   - Use a well-known repository (e.g., React, Express)
   - Keep it under 3 minutes
   - Highlight the problem it solves

3. **Project Description**
   ```
   Code Onboarding Assistant helps junior developers understand unfamiliar 
   codebases in minutes instead of days. Using AI-powered analysis, it provides:
   
   1. Instant repository overviews with tech stack and structure
   2. Natural language Q&A about the codebase
   3. Danger zone identification to prevent costly mistakes
   
   Built with Node.js, React, and Claude AI for the IBM Bob Dev Day Hackathon.
   ```

4. **Technical Details**
   - Backend: Node.js + Express
   - Frontend: React + Vite + Tailwind CSS
   - AI: Claude (Anthropic)
   - APIs: GitHub REST API

5. **Impact Statement**
   ```
   This tool addresses the "Turn idea into impact faster" challenge by:
   - Reducing onboarding time from days to minutes
   - Preventing junior developer mistakes in critical code
   - Freeing senior developers from repetitive orientation questions
   - Enabling faster contribution to unfamiliar codebases
   ```

## Production Deployment (Optional)

### Backend Deployment Options

**Heroku:**
```bash
# Install Heroku CLI
heroku create code-onboarding-backend

# Set environment variables
heroku config:set AI_API_KEY=your_key_here
heroku config:set FRONTEND_URL=https://your-frontend.com

# Deploy
git subtree push --prefix backend heroku main
```

**Railway:**
1. Connect your GitHub repository
2. Select the `backend` directory as root
3. Add environment variables in dashboard
4. Deploy automatically on push

**Render:**
1. Create new Web Service
2. Connect GitHub repository
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables

### Frontend Deployment Options

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

cd frontend
vercel

# Follow prompts
# Set VITE_API_URL to your backend URL
```

**Netlify:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

cd frontend
npm run build
netlify deploy --prod --dir=dist

# Set VITE_API_URL in Netlify dashboard
```

**GitHub Pages:**
```bash
cd frontend

# Update vite.config.js base path
# base: '/code-onboarding-assistant/'

npm run build
git subtree push --prefix frontend/dist origin gh-pages
```

## Environment Variables for Production

### Backend
```env
AI_API_KEY=your_production_key
GITHUB_TOKEN=your_github_token
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend
```env
VITE_API_URL=https://your-backend-domain.com
```

## Monitoring and Maintenance

### Things to Monitor
- API rate limits (GitHub and Anthropic)
- Response times (should be < 30s)
- Error rates
- User feedback

### Regular Maintenance
- Update dependencies monthly
- Monitor API costs
- Review and respond to issues
- Update documentation as needed

## Security Considerations

### Before Going Public
- [ ] Never commit .env files
- [ ] Use environment variables for all secrets
- [ ] Implement rate limiting on backend
- [ ] Add request validation
- [ ] Set up CORS properly
- [ ] Use HTTPS in production
- [ ] Monitor API usage and costs

## Support

For deployment issues:
1. Check the logs
2. Verify environment variables
3. Test locally first
4. Open an issue on GitHub

---

Good luck with your hackathon submission! 🚀
