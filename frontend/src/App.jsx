import { useState } from 'react';
import RepoInput from './components/RepoInput';
import Overview from './components/Overview';
import QAPanel from './components/QAPanel';
import DangerZones from './components/DangerZones';
import './App.css';

function App() {
  const [repoData, setRepoData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const handleRepoAnalyzed = (data) => {
    setRepoData(data);
    setError(null);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Code Onboarding Assistant
          </h1>
          <p className="text-center text-gray-400">
            Understand any GitHub repository in minutes
          </p>
        </header>

        {/* Repo Input - Always visible */}
        <RepoInput 
          onAnalyzed={handleRepoAnalyzed}
          onError={handleError}
          loading={loading}
          setLoading={setLoading}
        />

        {/* Error Display */}
        {error && (
          <div className="mt-6 p-4 bg-red-900/50 border border-red-500 rounded-lg">
            <p className="text-red-200">{error}</p>
          </div>
        )}

        {/* Main Content - Shows after analysis */}
        {repoData && (
          <div className="mt-8">
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-6 border-b border-gray-700">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'overview'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('qa')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'qa'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                Ask Questions
              </button>
              <button
                onClick={() => setActiveTab('dangers')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'dangers'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                Danger Zones
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-gray-800 rounded-lg shadow-xl">
              {activeTab === 'overview' && (
                <Overview data={repoData} />
              )}
              {activeTab === 'qa' && (
                <QAPanel repoData={repoData} />
              )}
              {activeTab === 'dangers' && (
                <DangerZones repoData={repoData} />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;