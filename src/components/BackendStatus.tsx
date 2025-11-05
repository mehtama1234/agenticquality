import React from 'react';
import { useProjects } from '../hooks/useProjects';

export function BackendStatus() {
  const { projects, loading, error } = useProjects();

  return (
    <div className="fixed top-4 right-4 bg-gray-900 text-white p-4 rounded-lg max-w-sm z-50">
      <h3 className="font-bold text-sm mb-2">Backend Connection Status</h3>
      
      {loading && (
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          <span className="text-xs">Connecting to backend...</span>
        </div>
      )}
      
      {error && (
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span className="text-xs">Error: {error}</span>
        </div>
      )}
      
      {!loading && !error && projects.length > 0 && (
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs">Connected to backend API</span>
          </div>
          <div className="text-xs text-gray-300">
            {projects.length} project(s) loaded
          </div>
          <div className="text-xs text-gray-400">
            {projects.map(p => p.name).join(', ')}
          </div>
        </div>
      )}
    </div>
  );
}