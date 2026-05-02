# 🎯 Features Documentation

## Core Features

### 1. 📊 Repository Overview

**What it does:**
Analyzes any public GitHub repository and provides a comprehensive overview in seconds.

**Information provided:**
- **Project Summary** - 2-3 sentence description of what the project does
- **Tech Stack** - List of technologies and frameworks used
- **Dependencies** - Main packages and libraries
- **How to Run** - Step-by-step local setup instructions
- **Folder Structure** - Explanation of what each directory contains
- **Entry Points** - Where code execution begins

**Use cases:**
- Quick understanding of unfamiliar projects
- Onboarding new team members
- Evaluating open-source projects
- Learning from popular repositories

**Technical implementation:**
- Fetches repository file tree via GitHub API
- Identifies and downloads key files (README, package.json, etc.)
- Sends context to Claude AI for analysis
- Returns structured JSON response
- Displays in clean, organized UI

---

### 2. 💬 Natural Language Q&A

**What it does:**
Allows developers to ask questions about the codebase in plain English and get detailed answers with file references.

**Example questions:**
- "Where is authentication handled?"
- "How does the payment flow work?"
- "What happens when a user submits the login form?"
- "Where are API routes defined?"
- "How is the database connection managed?"

**Response includes:**
- **Direct Answer** - Clear explanation in plain English
- **File References** - Specific files that are relevant
- **Line Numbers** - Exact locations when applicable
- **Additional Context** - Why these files matter

**Use cases:**
- Understanding specific features
- Debugging issues
- Code review preparation
- Learning implementation patterns
- Finding where to make changes

**Technical implementation:**
- Analyzes question to identify relevant keywords
- Searches file tree for matching files
- Fetches relevant files from GitHub
- Sends question + context to Claude AI
- Returns structured answer with references
- Maintains conversation history in UI

---

### 3. ⚠️ Danger Zones

**What it does:**
Identifies files and modules that junior developers should be careful with or avoid modifying.

**Risk levels:**
- **High Risk** - Critical files that could break the entire application
- **Medium Risk** - Important files that require careful handling

**For each danger zone:**
- **File Path** - Exact location in the repository
- **Risk Level** - High or Medium
- **Why It's Dangerous** - Explanation of potential issues
- **What To Do Instead** - Guidance on safe alternatives

**Common danger zones:**
- Database migrations
- Authentication/authorization logic
- Payment processing
- Core routing engines
- Build/deployment scripts
- Configuration files affecting production

**Use cases:**
- Preventing costly mistakes
- Guiding junior developers
- Code review focus areas
- Risk assessment
- Onboarding safety

**Technical implementation:**
- Analyzes file tree and key files
- Uses AI to identify high-risk patterns
- Categorizes by risk level
- Provides actionable guidance
- Displays with visual risk indicators

---

## User Interface Features

### Clean, Modern Design
- Dark theme optimized for developers
- Tailwind CSS for consistent styling
- Responsive layout (desktop-focused)
- Clear visual hierarchy

### Loading States
- Animated spinners during API calls
- Progress indicators
- Disabled buttons during processing
- Clear status messages

### Error Handling
- User-friendly error messages
- Retry mechanisms
- Graceful degradation
- Network error handling

### Tabbed Navigation
- Easy switching between features
- Persistent state within session
- Clear active tab indicators
- Keyboard navigation support

---

## Technical Features

### Smart File Prioritization
- Identifies key files automatically
- Prioritizes documentation and config files
- Limits API calls for efficiency
- Caches file tree data

### GitHub Integration
- Works with any public repository
- Respects rate limits
- Optional token for higher limits
- Handles various repository structures

### AI-Powered Analysis
- Uses Claude 3.5 Sonnet
- Context-aware responses
- Structured output parsing
- Error recovery

### Performance Optimizations
- Parallel file fetching
- Efficient API usage
- Response caching
- Minimal re-renders

---

## Security Features

### API Key Protection
- Environment variables for secrets
- No hardcoded credentials
- CORS configuration
- Request validation

### Safe Defaults
- Public repositories only
- No code execution
- Read-only operations
- Rate limiting ready

---

## Developer Experience

### Easy Setup
- 5-minute quick start
- Clear documentation
- Setup validation script
- Example configurations

### Good Error Messages
- Specific error descriptions
- Actionable suggestions
- Debug information
- Helpful logs

### Extensibility
- Modular architecture
- Clear separation of concerns
- Easy to add features
- Well-documented code

---

## Limitations (MVP)

### Current Scope
- ✅ Public repositories only
- ✅ No user authentication
- ✅ No session persistence
- ✅ GitHub only (no GitLab/Bitbucket)
- ✅ No real-time streaming
- ✅ Desktop-focused UI

### Future Enhancements
See [CONTRIBUTING.md](CONTRIBUTING.md) for feature ideas and roadmap.

---

## Performance Metrics

### Expected Response Times
- Repository Analysis: 10-30 seconds
- Q&A Response: 5-15 seconds
- Danger Zones: 10-20 seconds

### Scalability
- Handles repositories up to 10,000 files
- Supports multiple concurrent users
- Efficient API usage
- Minimal server resources

---

## Browser Support

### Tested Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Requirements
- JavaScript enabled
- Modern browser (ES6+ support)
- Stable internet connection
- No special plugins needed

---

For more information, see:
- [README.md](README.md) - Full documentation
- [QUICK_START.md](QUICK_START.md) - Setup guide
- [DEMO.md](DEMO.md) - Example walkthrough
