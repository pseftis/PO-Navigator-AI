"use client";

import React, { useState } from 'react';
import Link from 'next/link';

interface IPOStep {
  id: number;
  title: string;
  tagline: string;
  timeframe: string;
  description: string;
  aiAction: string;
  color: string;
  icon: string;
}

export default function Home() {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Simulators State
  // Step 1: Readiness
  const [rev, setRev] = useState("25");
  const [profit, setProfit] = useState("3");
  const [years, setYears] = useState("4");
  const [readinessScore, setReadinessScore] = useState<number | null>(null);

  // Step 2: Advisors
  const [advisorType, setAdvisorType] = useState("Merchant Banker");
  const [matchedAdvisors, setMatchedAdvisors] = useState<any[]>([]);

  // Step 3: Due diligence
  const [forensicResult, setForensicResult] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  // Step 4: DRHP Gen
  const [industry, setIndustry] = useState("Tech");
  const [generatedDraft, setGeneratedDraft] = useState("");

  // Step 5: SEBI Audit
  const [checkedAudit, setCheckedAudit] = useState(false);

  // Step 6: Exchanges
  const [exchange, setExchange] = useState("NSE Emerge");
  const [exchangePassed, setExchangePassed] = useState<boolean | null>(null);

  // Step 7: Roadshow
  const [valProp, setValProp] = useState("AI-powered compliance SaaS");
  const [pitchResult, setPitchResult] = useState("");

  // Step 8: Price Band
  const [eps, setEps] = useState("8.5");
  const [pe, setPe] = useState("20");
  const [priceFloor, setPriceFloor] = useState<number | null>(null);
  const [priceCap, setPriceCap] = useState<number | null>(null);

  // Step 9: Subscription
  const [qibSub, setQibSub] = useState(1.0);
  const [niiSub, setNiiSub] = useState(1.0);
  const [riiSub, setRiiSub] = useState(1.0);
  const [subscribing, setSubscribing] = useState(false);

  // Step 10: Allotment
  const [bidLots, setBidLots] = useState("1");
  const [mult, setMult] = useState("5");
  const [allotmentResult, setAllotmentResult] = useState<string | null>(null);

  // Step 11: Listing
  const [listingPremium, setListingPremium] = useState<number | null>(null);

  // Step 12: Compliance Calendar
  const [selectedQuarter, setSelectedQuarter] = useState("Q1");
  const [complianceList, setComplianceList] = useState<string[]>([]);

  // Steps Configuration
  const ipoSteps: IPOStep[] = [
    {
      id: 1,
      title: "Decide to Go Public",
      tagline: "Board Approval & Readiness",
      timeframe: "Week 1",
      icon: "📊",
      description: "The company's board approves raising money through an IPO. Before proceeding, promoters must verify exchange-specific eligibility criteria and audit corporate governance structure.",
      aiAction: "Check Listing Readiness",
      color: "blue"
    },
    {
      id: 2,
      title: "Appoint Advisors",
      tagline: "Hire Intermediaries",
      timeframe: "Week 2-3",
      icon: "🤝",
      description: "Promoters appoint SEBI-registered Merchant Bankers (Lead Managers), legal counsel, registrars, and peer-reviewed auditors to manage compliance and marketing.",
      aiAction: "Match Qualified Advisors",
      color: "purple"
    },
    {
      id: 3,
      title: "Conduct Due Diligence",
      tagline: "Vetting & Forensics",
      timeframe: "Week 4-8",
      icon: "🔍",
      description: "Advisors review legal matters, business operations, and financial history to ensure absolute accuracy of all material disclosures, protecting investors from errors.",
      aiAction: "Run Forensic Audit",
      color: "indigo"
    },
    {
      id: 4,
      title: "Prepare the DRHP",
      tagline: "Draft Prospectus",
      timeframe: "Week 9-14",
      icon: "📄",
      description: "This document contains details about the business model, financial statements, risks, promoter shareholdings, and how the IPO proceeds will be utilized.",
      aiAction: "Draft SEBI-Compliant Clauses",
      color: "pink"
    },
    {
      id: 5,
      title: "File DRHP with SEBI",
      tagline: "Regulatory Review",
      timeframe: "Week 15-20",
      icon: "🏛️",
      description: "SEBI reviews the draft prospectus and issues observations, requiring clarifications or additions before issuing the final approval for listing.",
      aiAction: "Verify Pre-Filing Compliance",
      color: "teal"
    },
    {
      id: 6,
      title: "Obtain Exchange Approvals",
      tagline: "NSE & BSE Listing Greenlight",
      timeframe: "Week 21-22",
      icon: "📈",
      description: "Apply for listing on stock exchanges (NSE Emerge or BSE SME). Exchanges inspect net worth, capital structure, and history before giving final nod.",
      aiAction: "Check Exchange Criteria",
      color: "green"
    },
    {
      id: 7,
      title: "Market the IPO (Roadshow)",
      tagline: "Investor Outreach",
      timeframe: "Week 23-24",
      icon: "📢",
      description: "Meet institutional investors (QIBs) and retail networks to explain the business model, valuation, and growth narrative, building bid demand.",
      aiAction: "Generate Investor Pitch",
      color: "orange"
    },
    {
      id: 8,
      title: "Set the Price",
      tagline: "Book Building Range",
      timeframe: "Week 25",
      icon: "🏷️",
      description: "Decide the final issue price band using book building (where demand sets the price within a band) or fixed-price methods.",
      aiAction: "Simulate Valuation & Pricing",
      color: "yellow"
    },
    {
      id: 9,
      title: "Open for Subscription",
      tagline: "Public Bidding Phase",
      timeframe: "Week 26 (3 Days)",
      icon: "📥",
      description: "The IPO opens for public bidding. Investors (QIB, Non-Institutional, and Retail) apply for shares during the 3-day subscription period.",
      aiAction: "Simulate Bids & Subscription",
      color: "emerald"
    },
    {
      id: 10,
      title: "Allot Shares",
      tagline: "Allocation & Refunds",
      timeframe: "Week 27",
      icon: "🎯",
      description: "Shares are allocated to successful applicants based on subscription categories. Refunds or release of blocked funds (ASBA) occur for others.",
      aiAction: "Run Allotment Probability Engine",
      color: "sky"
    },
    {
      id: 11,
      title: "List on the Exchange",
      tagline: "Listing Day Bell Ringing",
      timeframe: "Week 28",
      icon: "🔔",
      description: "The company's shares begin trading publicly on the stock exchange. The opening price is determined by a special pre-open call auction.",
      aiAction: "Simulate Listing Day Bell",
      color: "violet"
    },
    {
      id: 12,
      title: "Post-Listing Compliance",
      tagline: "Ongoing Disclosure Mandate",
      timeframe: "Ongoing",
      icon: "📋",
      description: "The company must make regular financial disclosures (quarterly audits, board meets) and comply with SEBI Listing Obligations and Disclosure Requirements (LODR).",
      aiAction: "Generate Compliance Calendar",
      color: "rose"
    }
  ];

  // Simulator Handlers
  const handleReadinessCheck = () => {
    const r = parseFloat(rev);
    const p = parseFloat(profit);
    const y = parseInt(years);
    let score = 30;
    if (r >= 20) score += 25;
    else score += (r / 20) * 25;
    if (p >= 3) score += 25;
    else score += (p / 3) * 25;
    if (y >= 3) score += 20;
    else score += 10;
    setReadinessScore(Math.round(Math.min(score, 100)));
  };

  const handleAdvisorMatch = () => {
    if (advisorType === "Merchant Banker") {
      setMatchedAdvisors([
        { name: "Apex Capital Lead Managers", reg: "INM000012345", match: "98%" },
        { name: "Vanguard Investment Partners", reg: "INM000067890", match: "94%" }
      ]);
    } else if (advisorType === "Legal Advisor") {
      setMatchedAdvisors([
        { name: "Lex Juris Associates (SEBI Specialist)", reg: "LGL-9872", match: "96%" },
        { name: "Veritas Partners", reg: "LGL-4561", match: "91%" }
      ]);
    } else {
      setMatchedAdvisors([
        { name: "AuditShield Peer-Reviewed Chartered", reg: "ICAI-0982", match: "97%" },
        { name: "V. K. Sharma & Co.", reg: "ICAI-3421", match: "89%" }
      ]);
    }
  };

  const handleForensicScan = () => {
    setScanning(true);
    setForensicResult(null);
    setTimeout(() => {
      setScanning(false);
      setForensicResult("✅ File Check Complete. Metadata Signature Authentic. No hidden edits or AI-hallucinated figures detected. Ready for Audit.");
    }, 1500);
  };

  const handleDrhpDraft = () => {
    if (industry === "Tech") {
      setGeneratedDraft("SECTION II: RISK FACTORS - The company relies significantly on cloud infrastructure. Any downtime or cybersecurity failure could harm operations. SECTION III: OBJECTS OF THE ISSUE - The proceeds of ₹25.00 Cr will be utilized to fund R&D for AI document intelligence models.");
    } else if (industry === "Retail") {
      setGeneratedDraft("SECTION II: RISK FACTORS - We depend on third-party supply logistics. Increases in freight costs will adversely affect margins. SECTION III: OBJECTS OF THE ISSUE - The proceeds of ₹15.00 Cr will be utilized to establish 20 new retail storefronts.");
    } else {
      setGeneratedDraft("SECTION II: RISK FACTORS - Material shortages and supply fluctuations can disrupt manufacturing schedules. SECTION III: OBJECTS OF THE ISSUE - The proceeds of ₹30.00 Cr will be utilized to upgrade factory machinery in Pune.");
    }
  };

  const handleExchangeCheck = () => {
    if (exchange === "NSE Emerge") {
      setExchangePassed(true);
    } else {
      setExchangePassed(true);
    }
  };

  const handlePitchDraft = () => {
    setPitchResult(`📢 INVESTOR PITCH DECK:\n"Good morning, members. We are presenting an opportunity in a growing market. Driven by ${valProp}, our business is set to capture a huge market share. Our EBITDA has consistently grown, making us IPO-ready."`);
  };

  const handlePriceBand = () => {
    const e = parseFloat(eps) || 5;
    const p = parseFloat(pe) || 15;
    const mid = e * p;
    setPriceFloor(Math.round(mid * 0.95));
    setPriceCap(Math.round(mid * 1.05));
  };

  const handleSimulateSubscription = () => {
    setSubscribing(true);
    let count = 0;
    const interval = setInterval(() => {
      setQibSub(prev => +(prev + Math.random() * 2).toFixed(2));
      setNiiSub(prev => +(prev + Math.random() * 1.5).toFixed(2));
      setRiiSub(prev => +(prev + Math.random() * 0.8).toFixed(2));
      count++;
      if (count > 8) {
        clearInterval(interval);
        setSubscribing(false);
      }
    }, 300);
  };

  const handleAllotmentSim = () => {
    const m = parseFloat(mult) || 1;
    const prob = Math.round((1 / m) * 100);
    const win = Math.random() * 100 < prob;
    if (win) {
      setAllotmentResult(`🎉 Success! You have been allotted 1 LOT of shares. Blocked funds will be deducted, and shares will reflect in your Demat account shortly.`);
    } else {
      setAllotmentResult(`❌ Not Allotted. Due to heavy oversubscription (${m}x), shares were allotted via a computerized draw, and you were not selected. Blocked funds (ASBA) will be released immediately.`);
    }
  };

  const handleListingBell = () => {
    const cap = priceCap || 100;
    const gainPct = Math.round(15 + Math.random() * 35);
    setListingPremium(gainPct);
  };

  const handleComplianceList = () => {
    if (selectedQuarter === "Q1") {
      setComplianceList([
        "Reg 33: Submission of Financial Results (within 45 days of Q1 end)",
        "Reg 31: Shareholding Pattern Disclosure (within 21 days of Q1 end)",
        "Reg 13(3): Statement of Investor Complaints"
      ]);
    } else {
      setComplianceList([
        "Reg 33: Audited Financial Results (within 60 days of Financial Year end)",
        "Reg 34: Annual Report Submission",
        "Reg 43A: Dividend Distribution Policy Disclosure"
      ]);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans relative overflow-hidden bg-gradient-radial flex flex-col">
      {/* Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Header */}
      <header className="glass-panel sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              I
            </div>
            <h1 className="text-xl font-bold tracking-tight">
              IPO Mentor AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">+ Trust Engine</span>
            </h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-blue-400 font-semibold transition-colors text-sm uppercase tracking-wider">Platform</Link>
            <Link href="/assessment" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Assess</Link>
            <Link href="/assistant" className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wider">Assistant</Link>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl w-full mx-auto px-4 md:px-6 py-12 relative z-10 flex-1 flex flex-col">
        
        {/* Intro Hero */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-block px-4 py-1 rounded-full glass-panel border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            🇮🇳 INDIAN SEBI & EXCHANGE ROADMAP
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight leading-tight">
            Indian IPO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Process Orchestrator</span>
          </h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            Traditional Indian IPO filing takes 6–12 months. Our virtual orchestrator simplifies all 12 stages, integrating interactive AI helpers and simulators.
          </p>
        </div>

        {/* Timeline Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-1">
          
          {/* Left Column: 12-Step vertical timeline stepper */}
          <div className="lg:col-span-5 space-y-3 h-[calc(100vh-280px)] overflow-y-auto pr-2 scrollbar">
            {ipoSteps.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start space-x-3.5 ${
                    isActive
                      ? "bg-blue-600/10 border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                      : "bg-[#111]/40 border-white/5 hover:border-white/10 hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Step ID Avatar */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                    isActive
                      ? "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white"
                      : "bg-white/5 text-gray-400 border border-white/10"
                  }`}>
                    {step.id}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className={`font-bold text-sm truncate ${isActive ? "text-white" : "text-gray-300"}`}>
                        {step.title}
                      </h4>
                      <span className="text-[9px] font-mono text-gray-500 uppercase shrink-0 px-2 py-0.5 rounded bg-white/5">
                        {step.timeframe}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">{step.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: AI Control Room for the selected step */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 border border-white/10 shadow-2xl relative min-h-[500px] flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-t-3xl"></div>

            {/* Step info header */}
            {(() => {
              const step = ipoSteps.find(s => s.id === activeStep)!;
              return (
                <div className="space-y-4 flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{step.icon}</span>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Stage {step.id} of 12</span>
                      <h3 className="text-2xl font-bold text-white tracking-wide">{step.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{step.description}</p>

                  {/* Interactive Simulator Card */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-4">
                    <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                      <span>AI Sandbox: {step.aiAction}</span>
                    </h5>

                    {/* Step 1: Decide to Go Public */}
                    {activeStep === 1 && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] text-gray-400">Revenue (Cr)</label>
                            <input type="number" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={rev} onChange={e => setRev(e.target.value)} />
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400">Net Profit (Cr)</label>
                            <input type="number" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={profit} onChange={e => setProfit(e.target.value)} />
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400">Op Years</label>
                            <input type="number" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={years} onChange={e => setYears(e.target.value)} />
                          </div>
                        </div>
                        <button onClick={handleReadinessCheck} className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Calculate Readiness Score
                        </button>
                        {readinessScore !== null && (
                          <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                            <span className="text-xl font-bold text-blue-400">{readinessScore}/100</span>
                            <span className="text-xs text-gray-300">
                              {readinessScore >= 80 ? "🚀 High Listing Readiness. Ready to appoint Merchant Bankers." : "⚠️ Advisory recommended to restructure financials."}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 2: Appoint Advisors */}
                    {activeStep === 2 && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-gray-400">Select Advisor Role</label>
                          <select className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={advisorType} onChange={e => setAdvisorType(e.target.value)}>
                            <option>Merchant Banker</option>
                            <option>Legal Advisor</option>
                            <option>Auditor</option>
                          </select>
                        </div>
                        <button onClick={handleAdvisorMatch} className="w-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Scan Matching SEBI Advisory Directory
                        </button>
                        {matchedAdvisors.length > 0 && (
                          <div className="space-y-2">
                            {matchedAdvisors.map((ad, idx) => (
                              <div key={idx} className="flex justify-between items-center p-2.5 bg-white/5 rounded-xl text-xs">
                                <div>
                                  <p className="font-bold text-white">{ad.name}</p>
                                  <p className="text-[10px] text-gray-400 font-mono">Reg: {ad.reg}</p>
                                </div>
                                <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-[10px] font-semibold">{ad.match} Match</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 3: Conduct Due Diligence */}
                    {activeStep === 3 && (
                      <div className="space-y-3">
                        <p className="text-[11px] text-gray-400">Simulate a Zero-Trust analysis scanning audit balance sheets, director registers, and filings for metadata alterations or anomalies.</p>
                        <button onClick={handleForensicScan} disabled={scanning} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all disabled:opacity-50">
                          {scanning ? "Scanning Ledgers & Metadata..." : "Analyze uploaded financial reports"}
                        </button>
                        {forensicResult && (
                          <div className="p-3 bg-indigo-950/30 border border-indigo-500/20 rounded-xl text-xs text-indigo-300">
                            {forensicResult}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 4: Prepare the DRHP */}
                    {activeStep === 4 && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-gray-400">Select Industry Sector</label>
                          <select className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={industry} onChange={e => setIndustry(e.target.value)}>
                            <option>Tech</option>
                            <option>Retail</option>
                            <option>Manufacturing</option>
                          </select>
                        </div>
                        <button onClick={handleDrhpDraft} className="w-full bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Generate Draft Paragraph
                        </button>
                        {generatedDraft && (
                          <div className="p-3 bg-white/5 rounded-xl text-xs text-gray-300 font-mono max-h-32 overflow-y-auto">
                            {generatedDraft}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 5: File DRHP with SEBI */}
                    {activeStep === 5 && (
                      <div className="space-y-3">
                        <p className="text-[11px] text-gray-400">Before submitting, the AI checklist scans for essential statutory declarations and merchant bank certifications.</p>
                        <button onClick={() => setCheckedAudit(true)} className="w-full bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Run Pre-filing AI Audit Check
                        </button>
                        {checkedAudit && (
                          <div className="space-y-1.5 p-3 bg-white/5 rounded-xl text-xs">
                            <p className="text-green-400 flex items-center">✓ Promoter Share Lock-in checks: PASS</p>
                            <p className="text-green-400 flex items-center">✓ Objects of the Issue validation: PASS</p>
                            <p className="text-amber-400 flex items-center">⚠ Peer-Review Certificate: Update requested</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 6: Obtain Exchange Approvals */}
                    {activeStep === 6 && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-gray-400">Target Listing Exchange</label>
                          <select className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={exchange} onChange={e => setExchange(e.target.value)}>
                            <option>NSE Emerge</option>
                            <option>BSE SME</option>
                          </select>
                        </div>
                        <button onClick={handleExchangeCheck} className="w-full bg-green-600 hover:bg-green-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Verify Exchange Minimum Capitalization Requirements
                        </button>
                        {exchangePassed !== null && (
                          <div className="p-3 bg-green-950/20 border border-green-500/20 rounded-xl text-xs text-green-300">
                            ✅ Listing criteria check completed. Paid-up capital is within SEBI guidelines for {exchange} listings.
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 7: Market the IPO (Roadshow) */}
                    {activeStep === 7 && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-gray-400">Enter Core Value Proposition</label>
                          <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={valProp} onChange={e => setValProp(e.target.value)} />
                        </div>
                        <button onClick={handlePitchDraft} className="w-full bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Draft Institutional Roadshow Pitch
                        </button>
                        {pitchResult && (
                          <div className="p-3 bg-white/5 rounded-xl text-xs text-gray-300 whitespace-pre-wrap font-sans">
                            {pitchResult}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 8: Set the Price */}
                    {activeStep === 8 && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] text-gray-400">EPS (₹)</label>
                            <input type="number" step="0.1" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={eps} onChange={e => setEps(e.target.value)} />
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400">Industry P/E Ratio</label>
                            <input type="number" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={pe} onChange={e => setPe(e.target.value)} />
                          </div>
                        </div>
                        <button onClick={handlePriceBand} className="w-full bg-yellow-600 hover:bg-yellow-500 text-black text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Calculate Book-Building Valuation Band
                        </button>
                        {priceFloor !== null && priceCap !== null && (
                          <div className="p-3 bg-white/5 rounded-xl text-xs text-yellow-300">
                            📈 Estimated Price Band: <strong className="text-white">₹{priceFloor} - ₹{priceCap}</strong> per share
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 9: Open for Subscription */}
                    {activeStep === 9 && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                          <div className="bg-black/40 p-2 rounded-xl">
                            <span className="block text-[10px] text-gray-500">QIB</span>
                            <span className="font-bold text-white">{qibSub}x</span>
                          </div>
                          <div className="bg-black/40 p-2 rounded-xl">
                            <span className="block text-[10px] text-gray-500">NII</span>
                            <span className="font-bold text-white">{niiSub}x</span>
                          </div>
                          <div className="bg-black/40 p-2 rounded-xl">
                            <span className="block text-[10px] text-gray-500">Retail</span>
                            <span className="font-bold text-white">{riiSub}x</span>
                          </div>
                        </div>
                        <button onClick={handleSimulateSubscription} disabled={subscribing} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all disabled:opacity-50">
                          {subscribing ? "Receiving Bids..." : "Launch Subscription Simulation"}
                        </button>
                      </div>
                    )}

                    {/* Step 10: Allot Shares */}
                    {activeStep === 10 && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] text-gray-400">Bid Lot Count</label>
                            <input type="number" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={bidLots} onChange={e => setBidLots(e.target.value)} />
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400">Oversubscription Multiplier</label>
                            <input type="number" className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={mult} onChange={e => setMult(e.target.value)} />
                          </div>
                        </div>
                        <button onClick={handleAllotmentSim} className="w-full bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Determine Allotment Outcome
                        </button>
                        {allotmentResult && (
                          <div className="p-3 bg-white/5 rounded-xl text-xs text-gray-300">
                            {allotmentResult}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 11: List on the Exchange */}
                    {activeStep === 11 && (
                      <div className="space-y-3">
                        <p className="text-[11px] text-gray-400">Simulate opening day bell. The listing price depends on subscription demand and retail excitement.</p>
                        <button onClick={handleListingBell} className="w-full bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Ring listing bell
                        </button>
                        {listingPremium !== null && (
                          <div className="p-3 bg-violet-950/20 border border-violet-500/20 rounded-xl text-xs text-center">
                            🔔 Opening Bell: Stock lists at <strong className="text-green-400">+{listingPremium}% Premium</strong> over issue price!
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 12: Post-Listing Compliance */}
                    {activeStep === 12 && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-gray-400">Choose Filing Quarter</label>
                          <select className="w-full bg-black/50 border border-white/10 rounded-lg p-1.5 text-xs text-white" value={selectedQuarter} onChange={e => setSelectedQuarter(e.target.value)}>
                            <option>Q1</option>
                            <option>Annual</option>
                          </select>
                        </div>
                        <button onClick={handleComplianceList} className="w-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all">
                          Fetch Compliance Requirements
                        </button>
                        {complianceList.length > 0 && (
                          <div className="space-y-1.5 p-3 bg-white/5 rounded-xl text-xs text-gray-300">
                            {complianceList.map((item, idx) => (
                              <p key={idx} className="flex items-start">
                                <span className="text-rose-400 mr-2">•</span>
                                <span>{item}</span>
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Launch Workspace Section */}
            <div className="pt-6 border-t border-white/5 mt-6 shrink-0 flex justify-between items-center bg-black/20 p-4 rounded-2xl">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">Automate this process</p>
                <p className="text-xs text-white font-bold">Use IPO Mentor AI Modules</p>
              </div>
              <Link href="/assessment">
                <button className="bg-gradient-to-tr from-blue-600 to-indigo-600 hover:scale-105 transition-all text-white px-5 py-2 rounded-xl text-xs font-semibold">
                  Launch IPO Portal
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
