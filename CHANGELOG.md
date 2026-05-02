# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-02

### Added
- Initial MVP release for IBM Bob Dev Day Hackathon
- Backend API with three endpoints:
  - `/api/analyze` - Repository overview generation
  - `/api/ask` - Natural language Q&A about codebases
  - `/api/dangers` - Danger zone identification
- Frontend React application with three main features:
  - Repository overview with tech stack analysis
  - Interactive Q&A chat interface
  - Danger zones display with risk levels
- GitHub service for fetching repository data
- AI service integration with Claude (Anthropic)
- Smart file prioritization for efficient analysis
- Comprehensive documentation:
  - README.md with full setup instructions
  - QUICK_START.md for fast onboarding
  - CONTRIBUTING.md for contributors
  - DEPLOYMENT.md for deployment guide
  - DEMO.md with example walkthrough
  - DEMO_SCRIPT.md for video recording
- Backend setup validation script
- GitHub Actions CI/CD workflow
- MIT License

### Features
- Analyzes any public GitHub repository
- Provides instant project overviews
- Answers questions about code with file references
- Identifies high-risk files for junior developers
- Supports multiple programming languages
- Clean, modern UI with Tailwind CSS
- Error handling and loading states
- CORS configuration for local development

### Technical Details
- Node.js 18+ backend
- React 18 with Vite frontend
- Express.js REST API
- Axios for HTTP requests
- Claude AI for code analysis
- GitHub REST API integration

### Known Limitations
- Public repositories only
- No user authentication
- No session persistence
- GitHub only (no GitLab/Bitbucket)
- No real-time streaming
- Desktop-focused UI

[1.0.0]: https://github.com/YOUR_USERNAME/code-onboarding-assistant/releases/tag/v1.0.0
