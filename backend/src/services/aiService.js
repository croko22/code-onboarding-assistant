import axios from 'axios';

class AIService {
  constructor() {
    this.apiKey = process.env.AI_API_KEY;
    this.apiUrl = process.env.AI_API_URL || 'https://api.anthropic.com/v1/messages';
    this.model = process.env.AI_MODEL || 'claude-3-5-sonnet-20241022';
  }

  /**
   * Call Claude API with a prompt
   * @param {string} systemPrompt - System instructions
   * @param {string} userPrompt - User message
   * @returns {Promise<string>} - AI response
   */
  async callClaude(systemPrompt, userPrompt) {
    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          max_tokens: 4096,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: userPrompt
            }
          ]
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': this.apiKey,
            'anthropic-version': '2023-06-01'
          }
        }
      );

      return response.data.content[0].text;
    } catch (error) {
      console.error('Error calling Claude API:', error.response?.data || error.message);
      throw new Error(`AI service error: ${error.message}`);
    }
  }

  /**
   * Generate repository overview
   * @param {Object} repoData - Repository data including files and tree
   * @returns {Promise<Object>} - Structured overview
   */
  async generateOverview(repoData) {
    const systemPrompt = `You are a senior software engineer helping a junior developer understand a new codebase. 
Your role is to provide clear, concise explanations that help them get productive quickly.
Always be specific and reference actual files when explaining concepts.`;

    const fileContents = Object.entries(repoData.files)
      .map(([path, content]) => `\n--- ${path} ---\n${content}`)
      .join('\n\n');

    const userPrompt = `Analyze this GitHub repository and provide a structured overview for a junior developer who just joined the project.

Repository: ${repoData.owner}/${repoData.repo}

File Tree (${repoData.fileTree.length} files):
${repoData.fileTree.slice(0, 50).map(f => f.path).join('\n')}

Key Files:
${fileContents}

Please provide a JSON response with the following structure:
{
  "summary": "2-3 sentence description of what this project does",
  "techStack": ["list", "of", "technologies"],
  "dependencies": ["main", "dependencies"],
  "howToRun": "Step-by-step instructions to run locally",
  "folderStructure": [
    {
      "path": "folder/path",
      "purpose": "what this folder contains and why"
    }
  ],
  "entryPoints": [
    {
      "file": "path/to/file",
      "description": "what happens here"
    }
  ]
}

Be specific and reference actual files from the repository.`;

    const response = await this.callClaude(systemPrompt, userPrompt);
    
    // Parse JSON from response
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No JSON found in response');
    } catch (error) {
      console.error('Error parsing AI response:', error);
      // Return a fallback structure
      return {
        summary: response.substring(0, 300),
        techStack: [],
        dependencies: [],
        howToRun: "Unable to parse instructions",
        folderStructure: [],
        entryPoints: []
      };
    }
  }

  /**
   * Answer a question about the repository
   * @param {Object} repoData - Repository data
   * @param {string} question - User's question
   * @param {Object} relevantFiles - Additional relevant files
   * @returns {Promise<Object>} - Answer with file references
   */
  async answerQuestion(repoData, question, relevantFiles = {}) {
    const systemPrompt = `You are a senior software engineer helping a junior developer understand a codebase.
Answer their questions clearly and always reference specific files and line numbers when relevant.
If you're not sure, say so - don't make up information.`;

    const allFiles = { ...repoData.files, ...relevantFiles };
    const fileContents = Object.entries(allFiles)
      .map(([path, content]) => `\n--- ${path} ---\n${content}`)
      .join('\n\n');

    const userPrompt = `Repository: ${repoData.owner}/${repoData.repo}

Available Files:
${fileContents}

Question: ${question}

Please provide a JSON response with this structure:
{
  "answer": "Clear, direct answer to the question",
  "fileReferences": [
    {
      "file": "path/to/file",
      "relevance": "why this file is relevant",
      "specificLines": "line numbers or sections if applicable"
    }
  ],
  "explanation": "Additional context or explanation if needed"
}`;

    const response = await this.callClaude(systemPrompt, userPrompt);
    
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('No JSON found in response');
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return {
        answer: response,
        fileReferences: [],
        explanation: ""
      };
    }
  }

  /**
   * Identify danger zones in the repository
   * @param {Object} repoData - Repository data
   * @returns {Promise<Array>} - List of dangerous files/areas
   */
  async identifyDangerZones(repoData) {
    const systemPrompt = `You are a senior software engineer identifying high-risk areas in a codebase for a junior developer.
Focus on files that could cause serious problems if modified incorrectly.
Be specific about WHY each area is dangerous and what to do instead.`;

    const fileContents = Object.entries(repoData.files)
      .map(([path, content]) => `\n--- ${path} ---\n${content}`)
      .join('\n\n');

    const userPrompt = `Analyze this repository and identify files/modules that a junior developer should be careful with or avoid modifying.

Repository: ${repoData.owner}/${repoData.repo}

File Tree:
${repoData.fileTree.slice(0, 100).map(f => f.path).join('\n')}

Key Files:
${fileContents}

Please provide a JSON response with this structure:
{
  "dangerZones": [
    {
      "file": "path/to/file",
      "riskLevel": "High" or "Medium",
      "reason": "Why this is dangerous to modify",
      "whatToDoInstead": "Guidance on how to safely work with this area"
    }
  ]
}

Focus on:
- Database migrations
- Core authentication/authorization logic
- Payment processing
- Data validation/sanitization
- Configuration files that affect production
- Build/deployment scripts`;

    const response = await this.callClaude(systemPrompt, userPrompt);
    
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return parsed.dangerZones || [];
      }
      throw new Error('No JSON found in response');
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return [];
    }
  }
}

export default new AIService();
