import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans relative overflow-hidden bg-gradient-radial">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none"></div>

      <header className="fixed w-full top-0 z-50 glass-panel border-b-0 border-b-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              I
            </div>
            <h1 className="text-2xl font-bold tracking-tight">IPO Mentor AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">+ Trust Engine</span></h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Platform</Link>
            <Link href="/assessment" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Assess</Link>
            <Link href="/assistant" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Assistant</Link>
          </nav>
          <Link href="/assessment">
            <button className="glass-panel hover:bg-white/10 text-white px-6 py-2.5 rounded-full font-medium transition-all duration-300 border border-white/20 hover:border-blue-400">
              Start Journey
            </button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-40 pb-20 relative z-10">
        <div className="text-center mb-24 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 rounded-full glass-panel border border-blue-500/30 text-blue-400 text-sm font-semibold tracking-wide mb-6">
            ENTERPRISE-GRADE IPO AUTOMATION
          </div>
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
            Navigate Your SME IPO <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 glow-text">With Absolute Certainty</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            An intelligent, secure, and comprehensive platform combining AI document intelligence, continuous compliance, and a zero-trust verification engine.
          </p>
          
          <div className="mt-10 flex justify-center space-x-4">
            <Link href="/assistant">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 glow-box transform hover:-translate-y-1">
                Launch AI Assistant
              </button>
            </Link>
            <Link href="/assessment">
              <button className="glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 border border-white/10 hover:border-white/30 transform hover:-translate-y-1">
                Check Readiness Score
              </button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up delay-200">
          {[
            { title: "Learning Hub", icon: "📚", color: "blue", desc: "Interactive roadmaps and dynamic knowledge graphs for seamless regulatory education." },
            { title: "Algorithmic Assessment", icon: "🎯", color: "purple", desc: "Multidimensional scoring of your financial and structural maturity for public listing." },
            { title: "Context-Aware RAG", icon: "🤖", color: "indigo", desc: "Conversational AI that refines raw business inputs into strictly compliant DRHP language." },
            { title: "Smart Vault (VDR)", icon: "🔐", color: "green", desc: "End-to-end encrypted virtual data room with automated missing-file detection." },
            { title: "Zero-Trust Engine", icon: "🛡️", color: "red", desc: "Cryptographic forensic checks detecting forged PDFs and AI-hallucinated disclosures." },
            { title: "Automated DRHP", icon: "📄", color: "yellow", desc: "Synthesize collected data into a structurally compliant draft document in hours, not months." }
          ].map((feature, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-3xl hover:bg-white/[0.05] transition-all duration-500 group relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-${feature.color}-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-3xl mb-6 border border-white/10 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white tracking-wide">{feature.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
