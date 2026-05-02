# Contributing to Code Onboarding Assistant

Thank you for your interest in contributing! This project was built for the IBM Bob Dev Day Hackathon.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/code-onboarding-assistant.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Follow the [QUICK_START.md](QUICK_START.md) to set up your development environment

## Development Workflow

### Backend Development

```bash
cd backend
npm install
npm start  # Starts server with hot reload
```

### Frontend Development

```bash
cd frontend
npm install
npm run dev  # Starts Vite dev server
```

### Testing Your Changes

1. **Backend Setup Test:**
   ```bash
   cd backend
   node test-setup.js
   ```

2. **Manual Testing:**
   - Start both backend and frontend
   - Test with various GitHub repositories
   - Try all three features: Overview, Q&A, Danger Zones

3. **Test Different Scenarios:**
   - Large repositories (1000+ files)
   - Small repositories (< 50 files)
   - Different tech stacks (Python, JavaScript, Go, etc.)
   - Invalid URLs
   - Private repositories (should fail gracefully)

## Code Style

### Backend (Node.js)
- Use ES6+ features
- Use async/await over promises
- Add JSDoc comments for functions
- Handle errors gracefully with try/catch
- Log important operations with console.log

### Frontend (React)
- Use functional components with hooks
- Keep components focused and single-purpose
- Use Tailwind CSS for styling
- Handle loading and error states
- Add meaningful prop validation

## Commit Messages

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example:
```
feat: add syntax highlighting to code blocks
fix: handle GitHub API rate limit errors
docs: update installation instructions
```

## Pull Request Process

1. **Update documentation** if you changed functionality
2. **Test thoroughly** - both backend and frontend
3. **Update README.md** if you added features
4. **Keep PRs focused** - one feature/fix per PR
5. **Write a clear description** of what changed and why

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement

## Testing
- [ ] Tested locally
- [ ] Tested with multiple repositories
- [ ] No console errors

## Screenshots (if applicable)
Add screenshots for UI changes
```

## Feature Ideas

Want to contribute but not sure what to work on? Here are some ideas:

### High Priority
- [ ] Add response streaming for faster perceived performance
- [ ] Implement caching to avoid re-analyzing same repos
- [ ] Add syntax highlighting to code snippets
- [ ] Support for private repositories
- [ ] Better error messages and user feedback

### Medium Priority
- [ ] Add loading progress indicators
- [ ] Export analysis results as PDF/Markdown
- [ ] Add keyboard shortcuts
- [ ] Dark/light theme toggle
- [ ] Mobile-responsive design improvements

### Nice to Have
- [ ] Visual dependency graphs
- [ ] Code complexity metrics
- [ ] Integration with VS Code extension
- [ ] Multi-language support
- [ ] User accounts and saved analyses

## Bug Reports

Found a bug? Please open an issue with:

1. **Clear title** describing the bug
2. **Steps to reproduce** the issue
3. **Expected behavior** vs actual behavior
4. **Environment details** (OS, Node version, browser)
5. **Screenshots or logs** if applicable

## Questions?

- Open a GitHub issue for questions
- Check existing issues first
- Be respectful and constructive

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
