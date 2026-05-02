import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function DangerZones({ repoData }) {
  const [dangerZones, setDangerZones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const loadDangerZones = async () => {
    if (loaded) return; // Don't reload if already loaded
    
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_URL}/api/dangers`, {
        owner: repoData.owner,
        repo: repoData.repo,
        fileTree: repoData.overview.fileTree || [],
        files: repoData.overview.files || {}
      });

      if (response.data.success) {
        setDangerZones(response.data.data.dangerZones);
        setLoaded(true);
      } else {
        setError(response.data.error || 'Failed to identify danger zones');
      }
    } catch (err) {
      console.error('Error loading danger zones:', err);
      setError(err.response?.data?.error || 'Failed to load danger zones. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDangerZones();
  }, []);

  const getRiskColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'high':
        return 'border-red-500 bg-red-900/30';
      case 'medium':
        return 'border-yellow-500 bg-yellow-900/30';
      default:
        return 'border-gray-500 bg-gray-900/30';
    }
  };

  const getRiskBadgeColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'high':
        return 'bg-red-600 text-red-100';
      case 'medium':
        return 'bg-yellow-600 text-yellow-100';
      default:
        return 'bg-gray-600 text-gray-100';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="border-b border-gray-700 pb-4">
        <h2 className="text-2xl font-bold text-red-400">⚠️ Danger Zones</h2>
        <p className="text-sm text-gray-400 mt-1">
          Files and areas that require extra caution
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-3">
            <svg className="animate-spin h-8 w-8 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-gray-300">Analyzing danger zones...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-900/50 border border-red-500 rounded-lg p-4">
          <p className="text-red-200">{error}</p>
          <button
            onClick={loadDangerZones}
            className="mt-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && dangerZones.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg">✅ No critical danger zones identified</p>
          <p className="text-sm mt-2">This repository appears to have a safe structure for beginners</p>
        </div>
      )}

      {!loading && !error && dangerZones.length > 0 && (
        <div className="space-y-4">
          {dangerZones.map((zone, index) => (
            <div
              key={index}
              className={`rounded-lg p-5 border-2 ${getRiskColor(zone.riskLevel)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <code className="text-blue-400 font-mono text-sm break-all">
                    {zone.file}
                  </code>
                </div>
                <span className={`ml-4 px-3 py-1 rounded-full text-xs font-semibold ${getRiskBadgeColor(zone.riskLevel)}`}>
                  {zone.riskLevel || 'Unknown'} Risk
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-gray-300 mb-1">⚠️ Why This Is Dangerous:</p>
                  <p className="text-gray-300 text-sm">{zone.reason}</p>
                </div>

                <div className="bg-gray-800/50 rounded p-3 border border-gray-700">
                  <p className="text-sm font-semibold text-green-400 mb-1">✅ What To Do Instead:</p>
                  <p className="text-gray-300 text-sm">{zone.whatToDoInstead}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && dangerZones.length > 0 && (
        <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4 mt-6">
          <p className="text-sm text-blue-200">
            💡 <strong>Pro Tip:</strong> When in doubt, always ask a senior developer before modifying these files. 
            It's better to ask questions than to accidentally break something critical.
          </p>
        </div>
      )}
    </div>
  );
}

export default DangerZones;
