"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ReadinessResponse {
  score: number;
  level: string;
  recommendations: string[];
}

export default function ReadinessAssessment() {
  const [formData, setFormData] = useState({
    years_of_operation: 0,
    audited_financials: false,
    revenue_trend: "growing",
    legal_disputes: false,
    board_structure_formalized: false,
    promoter_shareholding_pct: 100,
  });

  const [result, setResult] = useState<ReadinessResponse | null>(null);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const handleAutofill = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setFormData(prev => ({ ...prev, ...customEvent.detail }));
      }
    };
    window.addEventListener("assessment-autofill", handleAutofill);
    return () => window.removeEventListener("assessment-autofill", handleAutofill);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.warn("Failed to fetch readiness score from backend. Using local assessment fallback.", err);
      
      let score = 0;
      const recommendations: string[] = [];
      
      if (formData.years_of_operation >= 3) {
        score += 20;
      } else {
        recommendations.push("SMEs typically need a 3-year track record for an IPO. Consider delaying or exploring alternate fundraising.");
      }
      
      if (formData.audited_financials) {
        score += 25;
      } else {
        recommendations.push("Audited financial statements for the last 3 years are mandatory. Hire a statutory auditor immediately.");
      }
      
      if (formData.revenue_trend.toLowerCase() === "growing") {
        score += 20;
      } else {
        recommendations.push("Investors prefer growing revenues. Prepare a strong Management Discussion & Analysis (MD&A) explaining the trend.");
      }
      
      if (!formData.legal_disputes) {
        score += 15;
      } else {
        recommendations.push("Ensure all legal disputes are transparently documented in the 'Outstanding Litigations' section of the draft prospectus.");
      }
      
      if (formData.board_structure_formalized) {
        score += 10;
      } else {
        recommendations.push("You must appoint Independent Directors to comply with corporate governance norms.");
      }
      
      if (formData.promoter_shareholding_pct >= 20) {
        score += 10;
      } else {
        recommendations.push("Promoters typically need to hold at least 20% post-issue capital.");
      }

      let level = "Not Ready";
      if (score > 80) level = "IPO Ready";
      else if (score > 60) level = "Preparation Phase";
      else if (score > 30) level = "Early Stage";

      setResult({
        score,
        level,
        recommendations
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans relative overflow-hidden bg-gradient-radial">
      <header className="glass-panel sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all">I</div>
            <h1 className="text-xl font-bold tracking-tight">Algorithmic Assessment</h1>
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Platform</Link>
            <Link href="/assessment" className="text-blue-400 font-semibold transition-colors text-sm uppercase tracking-wider">Assess</Link>
            <Link href="/assistant" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Assistant</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 relative z-10">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">IPO Readiness Matrix</h2>
          <p className="text-gray-400">Evaluate your structural and financial maturity for public listing.</p>
        </div>

        {!result ? (
          <form onSubmit={handleSubmit} className="glass-panel p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10 space-y-8 animate-fade-in-up delay-100">
            
            <div className="space-y-3">
              <label className="block text-sm font-semibold tracking-wide text-gray-300 uppercase">Years in Operation</label>
              <input 
                type="number" 
                className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-white transition-all"
                value={formData.years_of_operation || ''}
                placeholder="e.g. 5"
                onChange={(e) => setFormData({...formData, years_of_operation: Number(e.target.value)})}
              />
            </div>

            <div className="p-5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setFormData({...formData, audited_financials: !formData.audited_financials})}>
              <div>
                <h4 className="font-semibold text-white">Audited Financials</h4>
                <p className="text-xs text-gray-400 mt-1">Available for the last 3 financial years?</p>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${formData.audited_financials ? 'bg-blue-600' : 'bg-gray-700'}`}>
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${formData.audited_financials ? 'translate-x-6' : ''}`}></div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-semibold tracking-wide text-gray-300 uppercase">Revenue Trend</label>
              <select 
                className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-white transition-all appearance-none"
                value={formData.revenue_trend}
                onChange={(e) => setFormData({...formData, revenue_trend: e.target.value})}
              >
                <option value="growing">Growing YoY</option>
                <option value="flat">Flat / Stagnant</option>
                <option value="declining">Declining</option>
              </select>
            </div>

            <div className="p-5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setFormData({...formData, legal_disputes: !formData.legal_disputes})}>
              <div>
                <h4 className="font-semibold text-white">Material Litigations</h4>
                <p className="text-xs text-gray-400 mt-1">Are there outstanding legal disputes?</p>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${formData.legal_disputes ? 'bg-red-500' : 'bg-gray-700'}`}>
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${formData.legal_disputes ? 'translate-x-6' : ''}`}></div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setFormData({...formData, board_structure_formalized: !formData.board_structure_formalized})}>
              <div>
                <h4 className="font-semibold text-white">Formal Board Structure</h4>
                <p className="text-xs text-gray-400 mt-1">Independent Directors appointed?</p>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${formData.board_structure_formalized ? 'bg-blue-600' : 'bg-gray-700'}`}>
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${formData.board_structure_formalized ? 'translate-x-6' : ''}`}></div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-semibold tracking-wide text-gray-300 uppercase">Promoter Holding (%)</label>
              <input 
                type="number" 
                className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-white transition-all"
                value={formData.promoter_shareholding_pct}
                onChange={(e) => setFormData({...formData, promoter_shareholding_pct: Number(e.target.value)})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(59,130,246,0.3)] mt-6"
            >
              {loading ? "Computing Matrix..." : "Calculate Readiness Score"}
            </button>
          </form>
        ) : (
          <div className="glass-panel p-10 rounded-3xl border border-white/10 text-center animate-fade-in-up relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>
            <div className="mb-8">
              <p className="text-sm tracking-widest text-gray-400 uppercase font-semibold mb-4">Final Assessment Score</p>
              <div className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2 drop-shadow-lg">{result.score}<span className="text-3xl text-gray-600">/100</span></div>
              <h3 className="text-2xl font-bold text-white mt-4">{result.level}</h3>
            </div>
            
            {result.recommendations.length > 0 && (
              <div className="bg-blue-900/20 border border-blue-500/30 rounded-2xl p-6 text-left mb-8">
                <h4 className="font-bold text-blue-400 mb-4 flex items-center"><span className="text-xl mr-2">⚡</span> Strategic Recommendations</h4>
                <ul className="space-y-4">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start text-sm md:text-base">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300 leading-relaxed">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <button 
              onClick={() => setResult(null)}
              className="glass-panel hover:bg-white/10 border border-white/20 text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              Recalculate Matrix
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
