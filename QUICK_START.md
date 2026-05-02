# 🚀 Quick Start Guide

Get the Code Onboarding Assistant running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd code-onboarding-assistant

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Step 2: Configure Backend

```bash
cd backend

# Copy the example env file
cp .env.example .env

# Edit .env and add your Anthropic API key
# AI_API_KEY=sk-ant-your-actual-key-here
```

**Important:** Replace `your_anthropic_api_key_here` with your actual API key!

## Step 3: Test Backend Setup (Optional but Recommended)

```bash
# Still in backend directory
node test-setup.js
```

This will verify:
- ✅ Node.js version
- ✅ All dependencies installed
- ✅ Environment variables configured
- ✅ Services can be imported

## Step 4: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

You should see:
```
🚀 Code Onboarding Backend running on port 3001
🤖 AI API: Configured
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Step 5: Test It Out!

1. Open your browser to **http://localhost:5173**

2. Paste a GitHub repo URL, for example:
   ```
   https://github.com/facebook/react
   ```

3. Click **"Analyze"** and wait 10-30 seconds

4. Explore the three tabs:
   - **Overview** - Project summary and structure
   - **Ask Questions** - Interactive Q&A
   - **Danger Zones** - High-risk files to avoid

## Troubleshooting

### Backend won't start
```bash
# Check if port 3001 is already in use
lsof -i :3001  # Mac/Linux
netstat -ano | findstr :3001  # Windows

# Kill the process if needed
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows
```

### "AI API: NOT CONFIGURED"
- Make sure you edited `backend/.env`
- Your API key should start with `sk-ant-`
- No quotes needed around the key

### Frontend can't connect to backend
- Verify backend is running on port 3001
- Check browser console for CORS errors
- Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL

### GitHub rate limit errors
- Add a `GITHUB_TOKEN` to your backend `.env`
- Get one at: https://github.com/settings/tokens
- This increases rate limit from 60 to 5000 requests/hour

## Example Repositories to Try

- **React**: `https://github.com/facebook/react`
- **Express**: `https://github.com/expressjs/express`
- **Vue**: `https://github.com/vuejs/vue`
- **Next.js**: `https://github.com/vercel/next.js`
- **Vite**: `https://github.com/vitejs/vite`

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check out the [API documentation](README.md#api-endpoints)
- See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute

---

**Need help?** Open an issue on GitHub or check the troubleshooting section in README.md
