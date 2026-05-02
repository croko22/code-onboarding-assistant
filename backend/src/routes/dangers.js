import express from 'express';
import aiService from '../services/aiService.js';

const router = express.Router();

/**
 * POST /api/dangers
 * Identifies danger zones in the repository
 */
router.post('/', async (req, res) => {
  try {
    const { owner, repo, fileTree, files } = req.body;

    if (!owner || !repo || !fileTree) {
      return res.status(400).json({ error: 'Repository data is required' });
    }

    console.log(`Identifying danger zones for ${owner}/${repo}`);

    // Prepare data for AI
    const repoData = {
      owner,
      repo,
      fileTree,
      files: files || {}
    };

    // Get danger zones from AI
    console.log('Analyzing danger zones with AI...');
    const dangerZones = await aiService.identifyDangerZones(repoData);

    res.json({
      success: true,
      data: {
        dangerZones,
        count: dangerZones.length
      }
    });

  } catch (error) {
    console.error('Error in /api/dangers:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
