import React from 'react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-8">
            🚀 AI Builder Test Project
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Successfully deployed from GitHub with Next.js 14!
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Deployment Features</h2>
            <ul className="text-left space-y-2">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✅</span>
                GitHub Pages hosting
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✅</span>
                Next.js 14 with TypeScript
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✅</span>
                Tailwind CSS styling
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✅</span>
                Auto-deploy on push
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✅</span>
                Hot reload enabled
              </li>
            </ul>
          </div>
          <div className="mt-8 text-sm text-gray-500">
            <p>Built with AI Builder • Deployed via GitHub Actions</p>
            <p className="mt-2">
              <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded">
                🔄 Auto-deploy active
              </span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}