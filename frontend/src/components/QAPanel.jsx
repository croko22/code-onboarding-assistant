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

  const suggestedQuestions = [
    { icon: '🔐', text: "Where is authentication handled?" },
    { icon: '💳', text: "How does the payment flow work?" },
    { icon: '📝', text: "What happens when a user submits the login form?" },
    { icon: '✅', text: "How is data validated?" },
    { icon: '🛣️', text: "Where are API routes defined?" }
  ];

  return (
    <div className="flex flex-col h-[700px]">
      {/* Enhanced Header */}
      <div className="p-6 lg:p-8 border-b border-white/10 bg-gradient-to-r from-white/5 to-transparent">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-100">Ask Questions</h2>
            <p className="text-sm text-gray-400 mt-1">
              Get AI-powered answers about how the codebase works
            </p>
          </div>
        </div>
      </div>

      {/* Conversation Area */}
      <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="mb-8">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-xl"></div>
                <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
                  <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-200 mb-3">Start a Conversation</h3>
              <p className="text-gray-400 mb-8 max-w-md">Ask your first question about the repository and get instant AI-powered insights!</p>
            </div>
            
            <div className="w-full max-w-2xl space-y-3">
              <p className="text-sm font-bold text-gray-400 mb-4 flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Try These Questions:
              </p>
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuestion(q.text)}
                  className="group w-full text-left px-6 py-4 bg-gradient-to-r from-white/5 to-white/10 hover:from-white/10 hover:to-white/15 border border-white/10 hover:border-blue-500/30 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <span className="flex items-center gap-3 text-gray-300 group-hover:text-gray-100">
                    <span className="text-2xl">{q.icon}</span>
                    <span className="font-medium">{q.text}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {conversations.map((conv, index) => (
              <div key={index} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {conv.type === 'question' && (
                  <div className="flex justify-end mb-6">
                    <div className="max-w-[85%]">
                      <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                        <div className="relative bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl rounded-tr-sm px-6 py-4 shadow-xl">
                          <p className="text-white font-medium leading-relaxed">{conv.content}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3 justify-end">
                        <span className="text-xs text-gray-500 font-medium">You</span>
                        <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {conv.type === 'answer' && (
                  <div className="flex justify-start mb-6">
                    <div className="max-w-[90%]">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <span className="text-xs text-gray-500 font-bold">AI ASSISTANT</span>
                      </div>
                      
                      <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl rounded-tl-sm p-6 shadow-xl">
                          <p className="text-gray-200 whitespace-pre-wrap leading-relaxed mb-4">{conv.content.answer}</p>
                          
                          {conv.content.fileReferences && conv.content.fileReferences.length > 0 && (
                            <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                              <div className="flex items-center gap-2 mb-4">
                                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="text-sm font-bold text-blue-400">Referenced Files:</span>
                              </div>
                              {conv.content.fileReferences.map((ref, idx) => (
                                <div key={idx} className="bg-slate-950/50 rounded-xl p-4 border border-white/10 hover:border-blue-500/30 transition-all duration-200">
                                  <code className="text-blue-400 text-sm font-mono block mb-2 break-all">{ref.file}</code>
                                  <p className="text-gray-300 text-sm mb-2">{ref.relevance}</p>
                                  {ref.specificLines && (
                                    <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full font-medium">
                                      Lines: {ref.specificLines}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {conv.content.explanation && (
                            <div className="mt-6 pt-6 border-t border-white/10">
                              <p className="text-sm text-gray-400 italic leading-relaxed">{conv.content.explanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {conv.type === 'error' && (
                  <div className="flex justify-start mb-6">
                    <div className="max-w-[85%]">
                      <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/30 rounded-2xl rounded-tl-sm px-6 py-4 shadow-xl">
                        <div className="flex items-center gap-3 mb-2">
                          <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm font-bold text-red-400">ERROR</span>
                        </div>
                        <p className="text-red-200">{conv.content}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start mb-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="max-w-[85%]">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <span className="text-xs text-gray-500 font-bold">AI ASSISTANT</span>
                  </div>
                  
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl rounded-tl-sm p-6 shadow-xl">
                    <div className="flex items-center gap-4">
                      <svg className="animate-spin h-6 w-6 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-gray-400 font-medium">Analyzing and finding answer...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Enhanced Input Area */}
      <div className="p-6 lg:p-8 border-t border-white/10 bg-gradient-to-r from-white/5 to-transparent">
        <form onSubmit={handleAskQuestion}>
          <div className="relative">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question about the codebase..."
              className="w-full pl-6 pr-14 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300 hover:scale-110 active:scale-95 disabled:scale-100 shadow-lg shadow-blue-500/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QAPanel;
