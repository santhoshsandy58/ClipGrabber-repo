import React, { useState } from 'react';
import SingleDownloader from './components/SingleDownloader';
import BulkDownloader from './components/BulkDownloader';

function App() {
  const [activeTab, setActiveTab] = useState('single');

  return (
    <div className="min-h-screen bg-gray-900 text-white selection:bg-blue-500 selection:text-white pb-20">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 pt-12 md:pt-20">
        {/* Header */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-block mb-4 p-3 bg-gray-800/50 rounded-2xl border border-gray-700/50 backdrop-blur-xl shadow-xl">
            <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-200 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
            ClipGrabber Pro
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            The ultimate tool to download videos, images, and documents instantly.
            Choose manual entry or automate with clipboard scanning.
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-800/50 p-1.5 rounded-2xl backdrop-blur-sm border border-gray-700/50 flex space-x-2 shadow-lg">
            <button
              onClick={() => setActiveTab('single')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${activeTab === 'single'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
            >
              Single Download
            </button>
            <button
              onClick={() => setActiveTab('bulk')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${activeTab === 'bulk'
                  ? 'bg-green-600 text-white shadow-lg shadow-green-500/25'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
            >
              Bulk Automation
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="transition-all duration-500 ease-in-out transform">
          {activeTab === 'single' ? (
            <div className="animate-fadeIn">
              <SingleDownloader />
              <p className="text-center text-gray-500 mt-6 text-sm">
                Paste any direct URL to start downloading immediately.
              </p>
            </div>
          ) : (
            <div className="animate-fadeIn">
              <BulkDownloader />
              <p className="text-center text-gray-500 mt-6 text-sm">
                Copy multiple links to your clipboard and let automation handle the rest.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-6 left-0 right-0 text-center text-gray-600 text-sm z-10 pointer-events-none">
        <span className="bg-gray-900/80 px-4 py-2 rounded-full border border-gray-800/50 backdrop-blur-md">
          Designed for efficiency & speed
        </span>
      </footer>
    </div>
  );
}

export default App;
