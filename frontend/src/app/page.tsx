import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              I
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">IPO Mentor AI <span className="text-blue-600">+ Trust Engine</span></h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Learning Hub</Link>
            <Link href="/assessment" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Assess Readiness</Link>
            <Link href="/assistant" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">AI Assistant</Link>
          </nav>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-sm">
            Get Started
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Navigate Your SME IPO Journey <br className="hidden md:block" />
            <span className="text-blue-600">With Confidence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AI-driven education, compliance automation, document intelligence, and expert collaboration — all in one powerful ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 text-2xl">
              📚
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">1. Learning Hub</h3>
            <p className="text-gray-600">Educate yourself with interactive roadmaps, eligibility checkers, and industry-specific guidance.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6 text-2xl">
              🎯
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">2. Readiness Assessment</h3>
            <p className="text-gray-600">Measure your IPO preparedness with a gamified AI assessment and get an actionable score.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 text-2xl">
              🤖
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">3. AI IPO Assistant</h3>
            <p className="text-gray-600">Interact conversationally. The AI converts your responses into regulatory language seamlessly.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600 mb-6 text-2xl">
              📂
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">4. Smart Document System</h3>
            <p className="text-gray-600">Drag-and-drop uploads, missing document alerts, and auto-categorization for all compliance files.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6 text-2xl">
              🛡️
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">5. Trust Engine</h3>
            <p className="text-gray-600">Detect document forgery, AI-generated content, and verify data consistency across filings.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6 text-2xl">
              📄
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">6. Prospectus Generator</h3>
            <p className="text-gray-600">Automatically generate draft IPO documents in hours instead of months with verifiable audit trails.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
