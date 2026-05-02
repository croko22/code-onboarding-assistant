import express from 'express';
import githubService from '../services/githubService.js';
import aiService from '../services/aiService.js';

const router = express.Router();

/**
 * POST /api/ask
 * Answers a question about the repository
 */
router.post('/', async (req, res) => {
  try {
    const { repoUrl, question, fileTree, existingFiles } = req.body;

    if (!repoUrl || !question) {
      return res.status(400).json({ error: 'Repository URL and question are required' });
    }

    console.log(`Answering question for ${repoUrl}: ${question}`);

    // Parse the GitHub URL
    const { owner, repo } = githubService.parseRepoUrl(repoUrl);

    // Find relevant files based on the question
    const relevantFilePaths = githubService.findRelevantFiles(fileTree || [], question);
    
    console.log(`Found ${relevantFilePaths.length} relevant files`);

    // Fetch those files
    const relevantFiles = await githubService.getMultipleFiles(owner, repo, relevantFilePaths);

    // Prepare data for AI
    const repoData = {
      owner,
      repo,
      files: existingFiles || {}
    };

    // Get answer from AI
    console.log('Getting answer from AI...');
    const answer = await aiService.answerQuestion(repoData, question, relevantFiles);

    res.json({
      success: true,
      data: {
        question,
        answer: answer.answer,
        fileReferences: answer.fileReferences,
        explanation: answer.explanation,
        analyzedFiles: Object.keys(relevantFiles).length
      }
    });

  } catch (error) {
    console.error('Error in /api/ask:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
