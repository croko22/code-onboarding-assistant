import axios from 'axios';

class GitHubService {
  constructor() {
    this.baseURL = 'https://api.github.com';
    this.token = process.env.GITHUB_TOKEN || null;
  }

  /**
   * Get headers for GitHub API requests
   */
  getHeaders() {
    const headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'Code-Onboarding-Assistant'
    };
    
    if (this.token) {
      headers['Authorization'] = `token ${this.token}`;
    }
    
    return headers;
  }

  /**
   * Parse GitHub URL to extract owner and repo
   * @param {string} url - GitHub repository URL
   * @returns {Object} - { owner, repo }
   */
  parseRepoUrl(url) {
    const regex = /github\.com\/([^\/]+)\/([^\/]+)/;
    const match = url.match(regex);
    
    if (!match) {
      throw new Error('Invalid GitHub URL');
    }
    
    return {
      owner: match[1],
      repo: match[2].replace('.git', '')
    };
  }

  /**
   * Fetch repository file tree
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @returns {Promise<Array>} - Array of file objects
   */
  async getFileTree(owner, repo) {
    try {
      // First get the default branch
      const repoResponse = await axios.get(
        `${this.baseURL}/repos/${owner}/${repo}`,
        { headers: this.getHeaders() }
      );
      
      const defaultBranch = repoResponse.data.default_branch;
      
      // Get the tree recursively
      const treeResponse = await axios.get(
        `${this.baseURL}/repos/${owner}/${repo}/git/trees/${defaultBranch}?recursive=1`,
        { headers: this.getHeaders() }
      );
      
      return treeResponse.data.tree;
    } catch (error) {
      console.error('Error fetching file tree:', error.message);
      throw new Error(`Failed to fetch repository tree: ${error.message}`);
    }
  }

  /**
   * Fetch content of a specific file
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @param {string} path - File path
   * @returns {Promise<string>} - File content
   */
  async getFileContent(owner, repo, path) {
    try {
      const response = await axios.get(
        `${this.baseURL}/repos/${owner}/${repo}/contents/${path}`,
        { headers: this.getHeaders() }
      );
      
      // Decode base64 content
      const content = Buffer.from(response.data.content, 'base64').toString('utf-8');
      return content;
    } catch (error) {
      console.error(`Error fetching file ${path}:`, error.message);
      return null;
    }
  }

  /**
   * Fetch multiple files in parallel
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @param {Array<string>} paths - Array of file paths
   * @returns {Promise<Object>} - Object with path as key and content as value
   */
  async getMultipleFiles(owner, repo, paths) {
    const promises = paths.map(path => 
      this.getFileContent(owner, repo, path)
        .then(content => ({ path, content }))
    );
    
    const results = await Promise.all(promises);
    
    return results.reduce((acc, { path, content }) => {
      if (content) {
        acc[path] = content;
      }
      return acc;
    }, {});
  }

  /**
   * Identify and fetch key files from repository
   * @param {string} owner - Repository owner
   * @param {string} repo - Repository name
   * @param {Array} fileTree - Repository file tree
   * @returns {Promise<Object>} - Object with file paths and contents
   */
  async fetchKeyFiles(owner, repo, fileTree) {
    const keyFilePatterns = [
      // Documentation
      'README.md',
      'README.rst',
      'README.txt',
      
      // Package managers
      'package.json',
      'requirements.txt',
      'Pipfile',
      'pom.xml',
      'build.gradle',
      'Cargo.toml',
      'go.mod',
      'composer.json',
      
      // Entry points
      'index.js',
      'index.ts',
      'main.py',
      'app.py',
      'server.js',
      'server.ts',
      'main.go',
      'index.php',
      'Main.java',
      
      // Configuration
      '.env.example',
      'config.js',
      'config.json',
      'docker-compose.yml',
      'Dockerfile'
    ];
    
    // Find matching files in the tree
    const filesToFetch = fileTree
      .filter(item => item.type === 'blob')
      .filter(item => {
        const fileName = item.path.split('/').pop();
        return keyFilePatterns.includes(fileName) || 
               keyFilePatterns.some(pattern => item.path.endsWith(pattern));
      })
      .map(item => item.path)
      .slice(0, 20); // Limit to 20 files
    
    return await this.getMultipleFiles(owner, repo, filesToFetch);
  }

  /**
   * Find files relevant to a specific query
   * @param {Array} fileTree - Repository file tree
   * @param {string} query - User query
   * @returns {Array<string>} - Array of relevant file paths
   */
  findRelevantFiles(fileTree, query) {
    const queryLower = query.toLowerCase();
    const keywords = queryLower.split(/\s+/);
    
    // Common patterns for different concerns
    const patterns = {
      auth: ['auth', 'login', 'session', 'jwt', 'token', 'password'],
      payment: ['payment', 'stripe', 'paypal', 'checkout', 'billing'],
      database: ['db', 'database', 'model', 'schema', 'migration'],
      api: ['api', 'route', 'endpoint', 'controller'],
      ui: ['component', 'view', 'page', 'template']
    };
    
    // Determine which patterns match the query
    const matchedPatterns = [];
    for (const [category, terms] of Object.entries(patterns)) {
      if (terms.some(term => queryLower.includes(term))) {
        matchedPatterns.push(...terms);
      }
    }
    
    // Add query keywords
    matchedPatterns.push(...keywords);
    
    // Find matching files
    const relevantFiles = fileTree
      .filter(item => item.type === 'blob')
      .filter(item => {
        const pathLower = item.path.toLowerCase();
        return matchedPatterns.some(pattern => pathLower.includes(pattern));
      })
      .map(item => item.path)
      .slice(0, 10); // Limit to 10 files
    
    return relevantFiles;
  }
}

export default new GitHubService();
