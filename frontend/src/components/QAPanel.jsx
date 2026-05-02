import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function QAPanel({ repoData }) {
  const [question, setQuestion] = useState('');
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    
    if (!question.trim()) return;

    const userQuestion = question.trim();
    setQuestion('');
    setLoading(true);

    // Add user question to conversation
    setConversations(prev => [...prev, {
      type: 'question',
      content: userQuestion
    }]);

    try {
      const response = await axios.post(`${API_URL}/api/ask`, {
        repoUrl: `https://github.com/${repoData.owner}/${repoData.repo}`,
        question: userQuestion,
        fileTree: repoData.overview.fileTree || [],
        existingFiles: repoData.overview.files || {}
      });

      if (response.data.success) {
        setConversations(prev => [...prev, {
          type: 'answer',
          content: response.data.data
        }]);
      } else {
        setConversations(prev => [...prev, {
          type: 'error',
          content: response.data.error || 'Failed to get answer'
        }]);
      }
    } catch (error) {
      console.error('Error asking question:', error);
      setConversations(prev => [...prev, {
        type: 'error',
        content: error.response?.data?.error || 'Failed to get answer. Please try again.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="border-b border-gray-700 pb-4">
        <h2 className="text-2xl font-bold text-blue-400">Ask Questions</h2>
        <p className="text-sm text-gray-400 mt-1">
          Get answers about how the codebase works
        </p>
      </div>

      {/* Conversation History */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p className="mb-4">Ask your first question about the repository!</p>
            <div className="text-sm space-y-2">
              <p>💡 Try asking:</p>
              <ul className="list-none space-y-1">
                <li>"Where is authentication handled?"</li>
                <li>"How does the payment flow work?"</li>
                <li>"What happens when a user submits the login form?"</li>
              </ul>
            </div>
          </div>
        ) : (
          conversations.map((conv, index) => (
            <div key={index}>
              {conv.type === 'question' && (
                <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-700">
                  <p className="text-sm font-semibold text-blue-300 mb-1">You asked:</p>
                  <p className="text-gray-200">{conv.content}</p>
                </div>
              )}
              
              {conv.type === 'answer' && (
                <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                  <p className="text-sm font-semibold text-green-400 mb-2">Answer:</p>
                  <p className="text-gray-300 mb-4 whitespace-pre-wrap">{conv.content.answer}</p>
                  
                  {conv.content.fileReferences && conv.content.fileReferences.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-semibold text-gray-400">Referenced Files:</p>
                      {conv.content.fileReferences.map((ref, idx) => (
                        <div key={idx} className="bg-gray-800 rounded p-3 border border-gray-600">
                          <code className="text-blue-400 text-sm">{ref.file}</code>
                          <p className="text-gray-300 text-sm mt-1">{ref.relevance}</p>
                          {ref.specificLines && (
                            <p className="text-gray-400 text-xs mt-1">Lines: {ref.specificLines}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {conv.content.explanation && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-sm text-gray-400">{conv.content.explanation}</p>
                    </div>
                  )}
                </div>
              )}
              
              {conv.type === 'error' && (
                <div className="bg-red-900/30 rounded-lg p-4 border border-red-700">
                  <p className="text-red-300">{conv.content}</p>
                </div>
              )}
            </div>
          ))
        )}
        
        {loading && (
          <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-3">
              <svg className="animate-spin h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-gray-400">Analyzing and finding answer...</span>
            </div>
          </div>
        )}
      </div>

      {/* Question Input */}
      <form onSubmit={handleAskQuestion} className="flex gap-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about the codebase..."
          className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
        >
          Ask
        </button>
      </form>
    </div>
  );
}

export default QAPanel;
