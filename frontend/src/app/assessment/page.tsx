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
      console.error("Failed to fetch readiness score", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">I</div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">IPO Mentor AI</h1>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">IPO Readiness Assessment</h2>

        {!result ? (
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            
            <div>
              <label className="block font-medium text-gray-700 mb-2">How many years has the company been in operation?</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.years_of_operation}
                onChange={(e) => setFormData({...formData, years_of_operation: Number(e.target.value)})}
              />
            </div>

            <div className="flex items-center space-x-3">
              <input 
                type="checkbox" 
                id="audited"
                className="w-5 h-5 text-blue-600 rounded"
                checked={formData.audited_financials}
                onChange={(e) => setFormData({...formData, audited_financials: e.target.checked})}
              />
              <label htmlFor="audited" className="font-medium text-gray-700">Do you have audited financial statements for the last 3 years?</label>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">What is your revenue trend?</label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.revenue_trend}
                onChange={(e) => setFormData({...formData, revenue_trend: e.target.value})}
              >
                <option value="growing">Growing</option>
                <option value="flat">Flat / Stagnant</option>
                <option value="declining">Declining</option>
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <input 
                type="checkbox" 
                id="disputes"
                className="w-5 h-5 text-blue-600 rounded"
                checked={formData.legal_disputes}
                onChange={(e) => setFormData({...formData, legal_disputes: e.target.checked})}
              />
              <label htmlFor="disputes" className="font-medium text-gray-700">Are there any outstanding legal disputes or litigations?</label>
            </div>

            <div className="flex items-center space-x-3">
              <input 
                type="checkbox" 
                id="board"
                className="w-5 h-5 text-blue-600 rounded"
                checked={formData.board_structure_formalized}
                onChange={(e) => setFormData({...formData, board_structure_formalized: e.target.checked})}
              />
              <label htmlFor="board" className="font-medium text-gray-700">Is your board structure formalized with Independent Directors?</label>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-2">What is the promoter shareholding percentage?</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.promoter_shareholding_pct}
                onChange={(e) => setFormData({...formData, promoter_shareholding_pct: Number(e.target.value)})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-blue-400"
            >
              {loading ? "Calculating..." : "Get Readiness Score"}
            </button>
          </form>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center animate-fade-in-up">
            <div className="mb-6">
              <div className="text-6xl font-extrabold text-blue-600 mb-2">{result.score}<span className="text-2xl text-gray-400">/100</span></div>
              <h3 className="text-2xl font-bold text-gray-900">{result.level}</h3>
            </div>
            
            {result.recommendations.length > 0 && (
              <div className="bg-blue-50 rounded-xl p-6 text-left mb-6">
                <h4 className="font-bold text-blue-900 mb-4">AI Recommendations for IPO Preparation:</h4>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span className="text-blue-800">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <button 
              onClick={() => setResult(null)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Retake Assessment
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
