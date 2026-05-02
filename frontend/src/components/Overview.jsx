function Overview({ data }) {
  const { owner, repo, overview, fileCount, analyzedFiles } = data;

  return (
    <div className="p-6 space-y-6">
      {/* Repository Header */}
      <div className="border-b border-gray-700 pb-4">
        <h2 className="text-2xl font-bold text-blue-400">
          {owner}/{repo}
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          {fileCount} files • Analyzed {analyzedFiles} key files
        </p>
      </div>

      {/* Summary */}
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-200">What This Project Does</h3>
        <p className="text-gray-300 leading-relaxed">{overview.summary}</p>
      </section>

      {/* Tech Stack */}
      {overview.techStack && overview.techStack.length > 0 && (
        <section>
          <h3 className="text-xl font-semibold mb-3 text-gray-200">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {overview.techStack.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Dependencies */}
      {overview.dependencies && overview.dependencies.length > 0 && (
        <section>
          <h3 className="text-xl font-semibold mb-3 text-gray-200">Main Dependencies</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-300">
            {overview.dependencies.map((dep, index) => (
              <li key={index}>{dep}</li>
            ))}
          </ul>
        </section>
      )}

      {/* How to Run */}
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-200">How to Run Locally</h3>
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
            {overview.howToRun}
          </pre>
        </div>
      </section>

      {/* Folder Structure */}
      {overview.folderStructure && overview.folderStructure.length > 0 && (
        <section>
          <h3 className="text-xl font-semibold mb-3 text-gray-200">Folder Structure</h3>
          <div className="space-y-3">
            {overview.folderStructure.map((folder, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                <code className="text-blue-400 font-mono">{folder.path}</code>
                <p className="text-gray-300 mt-2">{folder.purpose}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Entry Points */}
      {overview.entryPoints && overview.entryPoints.length > 0 && (
        <section>
          <h3 className="text-xl font-semibold mb-3 text-gray-200">Entry Points</h3>
          <div className="space-y-3">
            {overview.entryPoints.map((entry, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                <code className="text-green-400 font-mono">{entry.file}</code>
                <p className="text-gray-300 mt-2">{entry.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Overview;
