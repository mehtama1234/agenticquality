import React from 'react';

export default function SimpleWorking() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Agentic Quality Platform
        </h1>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2">React is Working!</h2>
          <p className="text-gray-600">
            The app is rendering. The issue was with TypeScript module exports.
          </p>
          <div className="mt-4 space-y-2">
            <div className="p-3 bg-green-100 text-green-800 rounded">
              ✅ React rendering works
            </div>
            <div className="p-3 bg-green-100 text-green-800 rounded">
              ✅ Tailwind CSS works
            </div>
            <div className="p-3 bg-yellow-100 text-yellow-800 rounded">
              ⚠️ Complex imports need fixing
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}