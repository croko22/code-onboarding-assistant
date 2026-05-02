# 🎬 Demo Guide

## Example Walkthrough

This guide shows what to expect when using the Code Onboarding Assistant.

## Step 1: Analyze a Repository

**Input:** `https://github.com/expressjs/express`

**Expected Output (Overview Tab):**

### What This Project Does
Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It's designed to make building web applications and APIs quick and easy with a myriad of HTTP utility methods and middleware at your disposal.

### Tech Stack
- Node.js
- JavaScript
- Mocha (testing)
- EJS (templating)

### Main Dependencies
- body-parser
- cookie-parser
- debug
- finalhandler
- fresh
- merge-descriptors
- methods
- on-finished
- parseurl
- path-to-regexp
- proxy-addr
- qs
- range-parser
- safe-buffer
- send
- serve-static
- setprototypeof
- statuses
- type-is
- utils-merge
- vary

### How to Run Locally
```bash
# Clone the repository
git clone https://github.com/expressjs/express.git
cd express

# Install dependencies
npm install

# Run tests
npm test

# To use in your project
npm install express
```

### Folder Structure
- **lib/** - Core Express framework code
  - Contains the main application logic, routing, middleware handling
- **test/** - Test suite
  - Comprehensive tests using Mocha
- **examples/** - Example applications
  - Demonstrates various Express features and use cases

### Entry Points
- **lib/express.js** - Main entry point that exports the Express application factory
- **lib/application.js** - Core Application class with routing and middleware methods
- **lib/router/index.js** - Router implementation for handling HTTP requests

---

## Step 2: Ask Questions

### Example Q&A Session

**Q: "Where is middleware handled?"**

**A:** Middleware in Express is primarily handled in the `lib/application.js` and `lib/router/layer.js` files. The Application class has a `use()` method that registers middleware functions, which are then stored in a stack and executed sequentially when a request comes in.

**Referenced Files:**
- `lib/application.js` (lines 180-220) - Contains the `use()` method for registering middleware
- `lib/router/layer.js` - Implements the Layer class that wraps middleware functions
- `lib/router/route.js` - Handles route-specific middleware

**Explanation:** Express uses a middleware stack pattern where each middleware function has access to the request and response objects, and can either end the request-response cycle or pass control to the next middleware using `next()`.

---

**Q: "How does routing work?"**

**A:** Routing in Express is handled by the Router class in `lib/router/index.js`. When you define a route using methods like `app.get()` or `app.post()`, Express creates a Route object that stores the HTTP method, path pattern, and handler functions. When a request comes in, the router matches the request path against registered routes and executes the corresponding handlers.

**Referenced Files:**
- `lib/router/index.js` - Main Router implementation
- `lib/router/route.js` - Individual Route class
- `lib/application.js` (lines 470-490) - HTTP method helpers (get, post, etc.)

**Explanation:** The router uses path-to-regexp library to convert route paths into regular expressions for efficient matching. It supports parameters, wildcards, and regular expressions in route definitions.

---

**Q: "What happens when I call res.send()?"**

**A:** The `res.send()` method is defined in `lib/response.js`. It's a high-level method that automatically sets the Content-Type header based on the data type you're sending, converts the data to the appropriate format (JSON, HTML, Buffer, etc.), and sends the HTTP response.

**Referenced Files:**
- `lib/response.js` (lines 150-250) - Contains the `send()` method implementation
- `lib/utils.js` - Helper functions for content type detection

**Explanation:** `res.send()` is smart enough to handle different data types: strings become HTML, objects/arrays become JSON, and buffers are sent as-is. It also sets appropriate status codes and headers automatically.

---

## Step 3: Danger Zones

### Example Danger Zones Identified

#### 🔴 High Risk: `lib/router/index.js`
**Why This Is Dangerous:**
This is the core routing engine of Express. Any bugs here will break routing for all applications using Express. It handles request matching, middleware execution order, and error propagation. A single mistake could cause security vulnerabilities or break thousands of applications.

**What To Do Instead:**
- Never modify this file directly
- If you need custom routing behavior, create middleware or use Router instances
- For bug fixes, thoroughly test with the existing test suite and add new tests
- Discuss changes with maintainers before implementing

---

#### 🔴 High Risk: `lib/application.js`
**Why This Is Dangerous:**
This file contains the core Application class that all Express apps inherit from. Changes here affect every Express application's behavior. It manages the middleware stack, settings, and core HTTP methods.

**What To Do Instead:**
- Use middleware to extend functionality instead of modifying core
- Create wrapper functions or plugins for custom behavior
- If you must modify, ensure backward compatibility
- Add comprehensive tests for any changes

---

#### 🟡 Medium Risk: `lib/response.js` and `lib/request.js`
**Why This Is Dangerous:**
These files extend Node.js's native request and response objects. Incorrect modifications can cause memory leaks, security issues, or break existing applications that depend on specific behavior.

**What To Do Instead:**
- Use middleware to add custom properties to req/res
- Create helper functions instead of modifying prototypes
- Test thoroughly for memory leaks and performance impact
- Document any additions clearly

---

## Performance Tips

### For Large Repositories (1000+ files)
- Analysis may take 20-30 seconds
- GitHub API rate limits apply (60 requests/hour without token)
- Add a GitHub token to increase limit to 5000/hour

### For Faster Responses
- Start with smaller repositories to test
- Use specific questions rather than broad ones
- The tool caches file tree data during the session

## Common Use Cases

### 1. New Team Member Onboarding
**Scenario:** Junior developer joins team, needs to understand the codebase
**Solution:** 
1. Analyze the repo for overview
2. Ask "Where should I start contributing?"
3. Check danger zones before making changes

### 2. Code Review Preparation
**Scenario:** Need to review a PR in unfamiliar code
**Solution:**
1. Analyze the repo
2. Ask "How does [feature] work?"
3. Understand the context before reviewing

### 3. Learning New Technologies
**Scenario:** Want to learn how a popular framework works
**Solution:**
1. Analyze well-known repos (React, Express, Vue)
2. Ask specific questions about implementation
3. Study the referenced files

## Expected Response Times

- **Repository Analysis:** 10-30 seconds
- **Q&A Response:** 5-15 seconds
- **Danger Zones:** 10-20 seconds

Times vary based on:
- Repository size
- Complexity of the question
- API response times
- Network latency

## Troubleshooting Demo Issues

### "Analysis taking too long"
- Try a smaller repository first
- Check your internet connection
- Verify API key is valid

### "No danger zones found"
- This is normal for small/simple projects
- Try analyzing larger, production-grade repositories

### "Q&A not finding relevant files"
- Be more specific in your question
- Include technical terms from the codebase
- Try asking about specific features

---

**Ready to try it yourself?** Follow the [QUICK_START.md](QUICK_START.md) guide!
