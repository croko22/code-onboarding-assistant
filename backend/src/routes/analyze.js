import express from 'express';
import githubService from '../services/githubService.js';
import aiService from '../services/aiService.js';

const router = express.Router();

/**
 * POST /api/analyze
 * Analyzes a GitHub repository and returns an overview
 */
router.post('/', async (req, res) => {
  try {
    const { repoUrl } = req.body;

    if (!repoUrl) {
      return res.status(400).json({ error: 'Repository URL is required' });
    }

    console.log(`Analyzing repository: ${repoUrl}`);

    // Parse the GitHub URL
    const { owner, repo } = githubService.parseRepoUrl(repoUrl);

    // Fetch file tree
    console.log('Fetching file tree...');
    const fileTree = await githubService.getFileTree(owner, repo);

    // Fetch key files
    console.log('Fetching key files...');
    const keyFiles = await githubService.fetchKeyFiles(owner, repo, fileTree);

    // Prepare data for AI
    const repoData = {
      owner,
      repo,
      fileTree,
      files: keyFiles
    };

    // Generate overview using AI
    console.log('Generating overview with AI...');
    const overview = await aiService.generateOverview(repoData);

    // Return the overview along with repo metadata
    res.json({
      success: true,
      data: {
        owner,
        repo,
        overview,
        fileCount: fileTree.length,
        analyzedFiles: Object.keys(keyFiles).length
      }
    });

  } catch (error) {
    console.error('Error in /api/analyze:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
