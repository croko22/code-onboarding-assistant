import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function DangerZones({ repoData }) {
  const [dangerZones, setDangerZones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const loadDangerZones = async () => {
    if (loaded) return;
    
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

  const getRiskConfig = (level) => {
    switch (level?.toLowerCase()) {
      case 'high':
        return {
          border: 'border-red-500/50',
          bg: 'bg-red-500/10',
          badge: 'from-red-500 to-orange-500',
          icon: 'text-red-400',
          glow: 'from-red-500 to-orange-500'
        };
      case 'medium':
        return {
          border: 'border-yellow-500/50',
          bg: 'bg-yellow-500/10',
          badge: 'from-yellow-500 to-orange-500',
          icon: 'text-yellow-400',
          glow: 'from-yellow-500 to-orange-500'
        };
      default:
        return {
          border: 'border-blue-500/50',
          bg: 'bg-blue-500/10',
          badge: 'from-blue-500 to-cyan-500',
          icon: 'text-blue-400',
          glow: 'from-blue-500 to-cyan-500'
        };
    }
  };

  return (
    <div className="p-8 lg:p-12 space-y-8">
      {/* Enhanced Header */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
        <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6 lg:p-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-red-500/30">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-2">
                Danger Zones
              </h2>
              <p className="text-sm lg:text-base text-gray-400">
                Files and areas that require extra caution when modifying
              </p>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <p className="text-gray-300 font-bold text-lg">Analyzing danger zones...</p>
          <p className="text-gray-500 text-sm mt-2">This may take a moment</p>
        </div>
      )}

      {error && (
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-xl opacity-20"></div>
          <div className="relative bg-red-500/10 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6 lg:p-8 shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-red-300 font-bold text-lg mb-2">Error Loading Danger Zones</h3>
                <p className="text-red-200 mb-4">{error}</p>
                <button
                  onClick={loadDangerZones}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white rounded-xl text-sm font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-red-500/30"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && dangerZones.length === 0 && (
        <div className="text-center py-20">
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-2xl opacity-20"></div>
            <div className="relative w-32 h-32 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center border-4 border-green-500/30">
              <svg className="w-16 h-16 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-200 mb-3">All Clear!</h3>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            No critical danger zones identified. This repository appears to have a safe structure for beginners.
          </p>
        </div>
      )}

      {!loading && !error && dangerZones.length > 0 && (
        <>
          <div className="grid gap-6">
            {dangerZones.map((zone, index) => {
              const config = getRiskConfig(zone.riskLevel);
              return (
                <div
                  key={index}
                  className="relative group animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Enhanced glow effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${config.glow} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                  
                  {/* Card */}
                  <div className={`relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border-2 ${config.border} rounded-2xl p-6 lg:p-8 shadow-2xl hover:scale-[1.01] transition-all duration-300`}>
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                      <div className="flex-1 flex items-start gap-4">
                        <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${config.bg} rounded-xl flex items-center justify-center border ${config.border}`}>
                          <svg className={`w-6 h-6 ${config.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <code className="text-sm lg:text-base font-mono text-blue-400 break-all block font-semibold">
                            {zone.file}
                          </code>
                        </div>
                      </div>
                      <span className={`flex-shrink-0 px-5 py-2.5 bg-gradient-to-r ${config.badge} text-white rounded-full text-xs font-black shadow-lg whitespace-nowrap tracking-wide`}>
                        {zone.riskLevel?.toUpperCase() || 'UNKNOWN'} RISK
                      </span>
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                      {/* Why Dangerous */}
                      <div className="bg-slate-950/50 rounded-xl p-5 border border-white/10 hover:border-red-500/30 transition-colors duration-300">
                        <div className="flex items-start gap-3">
                          <svg className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-red-300 mb-2 uppercase tracking-wide">Why This Is Dangerous</p>
                            <p className="text-gray-300 text-sm lg:text-base leading-relaxed">{zone.reason}</p>
                          </div>
                        </div>
                      </div>

                      {/* What To Do Instead */}
                      <div className="bg-slate-950/50 rounded-xl p-5 border border-green-500/30 hover:border-green-500/50 transition-colors duration-300">
                        <div className="flex items-start gap-3">
                          <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div className="flex-1">
                            <p className="text-sm font-bold text-green-300 mb-2 uppercase tracking-wide">What To Do Instead</p>
                            <p className="text-gray-300 text-sm lg:text-base leading-relaxed">{zone.whatToDoInstead}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced Pro Tip */}
          <div className="relative group mt-10">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6 lg:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-blue-300 mb-3">💡 Pro Tip</h3>
                  <p className="text-gray-300 text-base lg:text-lg leading-relaxed">
                    When in doubt, <span className="font-bold text-blue-300">always ask a senior developer</span> before modifying these files. 
                    It's better to ask questions than to accidentally break something critical. 
                    Consider <span className="font-bold text-cyan-300">creating a backup branch</span> before making changes to high-risk areas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default DangerZones;
