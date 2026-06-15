'use client';

import { useState } from 'react';
import SearchSection from './components/SearchSection';
import ChatSection from './components/ChatSection';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'search' | 'chat'>('search');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Tavily RAG App</h1>
          <p className="text-gray-600">Search the web and chat with AI powered by Tavily and Claude</p>
        </header>

        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('search')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'search'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Search
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'chat'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            RAG Chatbot
          </button>
        </div>

        <div className="bg-white rounded-lg shadow">
          {activeTab === 'search' ? (
            <div className="p-6">
              <SearchSection />
            </div>
          ) : (
            <div style={{ height: '600px' }} className="rounded-lg overflow-hidden">
              <ChatSection />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
