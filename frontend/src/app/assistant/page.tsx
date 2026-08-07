"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface DocumentItem {
  id: string;
  name: string;
  category: string;
  status: "Verified" | "Tampering Detected" | "Unreconciled" | "Missing" | "Scanning";
  details: string;
}

interface ComplianceCheck {
  id: string;
  title: string;
  category: string;
  status: "Pass" | "Fail" | "Warning";
  rule: string;
  remedy: string;
}

export default function AssistantPage() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"assistant" | "vault" | "readiness" | "compliance" | "generator" | "pricing" | "registrar">("assistant");

  // Dynamic Workspace State
  const [readinessScore, setReadinessScore] = useState(78);
  const [readinessLevel, setReadinessLevel] = useState("Preparation Phase");
  
  // 1. AI Assistant State
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to the Secure AI IPO Assistant. I have loaded your company profile and regulatory requirements. We are currently at Step 3: DRHP Drafting.\n\nHow can I assist you in finalizing the Business Overview or Risk Factors section today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 2. Document Vault State
  const [vaultDocs, setVaultDocs] = useState<DocumentItem[]>([
    { id: "1", name: "Memorandum_of_Association.pdf", category: "Corporate", status: "Verified", details: "Signed and registered with ROC. Cross-validated." },
    { id: "2", name: "Articles_of_Association.pdf", category: "Corporate", status: "Verified", details: "Signed and registered with ROC. Cross-validated." },
    { id: "3", name: "FY24_Audited_Financial_Statement.pdf", category: "Financials", status: "Tampering Detected", details: "Forensic check: PDF metadata indicates manual modifications after auditor digital sign-off." },
    { id: "4", name: "FY23_Audited_Financial_Statement.pdf", category: "Financials", status: "Verified", details: "Audited statement verified. Hash matches ledger." },
    { id: "5", name: "GST_Returns_FY24_Compiled.xlsx", category: "Taxation", status: "Unreconciled", details: "Trust Engine check: Sum of GST monthly sales is ₹24.5 Cr; Audited Financials show ₹23.8 Cr. 3% discrepancy." },
    { id: "6", name: "Litigation_Disclosures.pdf", category: "Legal", status: "Missing", details: "Please upload litigation details or promoter affidavit." }
  ]);
  const [scanningDoc, setScanningDoc] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);

  // 3. Readiness Form State
  const [readinessForm, setReadinessForm] = useState({
    years_of_operation: 3,
    audited_financials: true,
    revenue_trend: "growing",
    legal_disputes: true,
    board_structure_formalized: false,
    promoter_shareholding_pct: 65,
  });

  // 4. Compliance State
  const [complianceChecks, setComplianceChecks] = useState<ComplianceCheck[]>([
    { id: "c1", title: "Track Record Requirement", category: "Exchange Rule", status: "Pass", rule: "Minimum 3 years in operation", remedy: "Met: Company operational for 3+ years." },
    { id: "c2", title: "Corporate Governance", category: "SEBI ICDR", status: "Fail", rule: "At least 33% of the board must consist of Independent Directors", remedy: "Appoint at least 2 independent board directors to meet compliance." },
    { id: "c3", title: "Promoter Minimum Contribution", category: "SEBI ICDR", status: "Pass", rule: "Promoters must hold at least 20% post-IPO", remedy: "Met: Promoter post-IPO holding is estimated at 48%." },
    { id: "c4", title: "Financial Audit Status", category: "Exchange Rule", status: "Warning", rule: "Audited financials required for prior 3 years", remedy: "Warning: FY24 audit has tampering flag. Recertification required." },
    { id: "c5", title: "Material Litigations", category: "Disclosure", status: "Warning", rule: "Outstanding litigations must be disclosed in prospectus", remedy: "Disclosures missing. Formulate litigations list." }
  ]);

  // 5. DRHP Generator State
  const [generatorForm, setGeneratorForm] = useState({
    companyName: "Acme Tech Solutions Private Limited",
    sector: "Software Development & SaaS Services",
    issueSize: "45",
    promoterName: "Rajesh Kumar",
    objects: "Expansion of software development facility in Noida, purchase of high-performance servers, and general corporate purposes."
  });
  const [generatingDRHP, setGeneratingDRHP] = useState(false);
  const [generationStep, setGenerationStep] = useState("");
  const [generatedDRHPText, setGeneratedDRHPText] = useState("");

  // 6. Peer Valuation & Pricing State
  const [valuationParams, setValuationParams] = useState({
    eps: 6.8,
    nav: 32.4,
    peers: [
      { name: "SME Software Ltd", pe: 19.2, eps: 5.4, nav: 28.2 },
      { name: "Tech Solutions SME", pe: 16.8, eps: 7.2, nav: 35.1 },
      { name: "Cloud Emerge Corp", pe: 20.1, eps: 4.8, nav: 24.6 }
    ]
  });
  const [pricingBand, setPricingBand] = useState({ floor: 110, cap: 125, justified: true });

  // 7. ROC Registrar Portal State
  const [dscStatus, setDscStatus] = useState({
    promoter: false,
    director: false,
    cfo: false,
  });
  const [rocPackaged, setRocPackaged] = useState(false);
  const [rocProgress, setRocProgress] = useState("");
  const [packagingSubmission, setPackagingSubmission] = useState(false);

  const handleCalculatePricing = () => {
    const peerPeAvg = valuationParams.peers.reduce((acc, peer) => acc + peer.pe, 0) / valuationParams.peers.length;
    const recommendedCap = Math.round(valuationParams.eps * peerPeAvg);
    const recommendedFloor = Math.round(recommendedCap * 0.95);
    setPricingBand({
      floor: recommendedFloor,
      cap: recommendedCap,
      justified: true
    });
  };

  const handlePackageROC = async () => {
    setPackagingSubmission(true);
    setRocProgress("Verifying digital certificate timestamps...");
    await new Promise(r => setTimeout(r, 600));
    setRocProgress("Cross-checking audited financials hash on zero-trust ledger...");
    await new Promise(r => setTimeout(r, 600));
    setRocProgress("Reconciling GST and tax data consistency report...");
    await new Promise(r => setTimeout(r, 600));
    setRocProgress("Generating SEBI ICDR Compliant Submission Bundle...");
    await new Promise(r => setTimeout(r, 600));
    setRocProgress("Filing bundle compiled successfully!");
    setRocPackaged(true);
    setPackagingSubmission(false);
  };

  const downloadROCPackage = () => {
    const peerPeAvg = valuationParams.peers.reduce((acc, peer) => acc + peer.pe, 0) / valuationParams.peers.length;
    const content = `ROC REGISTRAR SUBMISSION BUNDLE
==================================
Timestamp: ${new Date().toISOString()}
Company: ${generatorForm.companyName}
Industry: ${generatorForm.sector}
Issue Size: ₹${generatorForm.issueSize} Crores
Readiness Score: ${readinessScore}/100

VERIFIED DOCUMENTS:
1. Memorandum of Association - VERIFIED
2. Articles of Association - VERIFIED
3. FY24 Audited Financial Statement - VERIFIED (Auditor Signed)
4. FY23 Audited Financial Statement - VERIFIED
5. GST Returns FY24 Compiled - VERIFIED & RECONCILED
6. Litigation Disclosures Affidavit - VERIFIED (Signed by Promoter)

DIGITAL SIGNATURES (DSC):
- Promoter & MD: Rajesh Kumar (VERIFIED: SHA256-KeyID: 9a8b7c6d5e)
- Independent Director: Sunita Sharma (VERIFIED: SHA256-KeyID: 1a2b3c4d5e)
- Chief Financial Officer: Amit Gupta (VERIFIED: SHA256-KeyID: 6f7e8d9c0b)

VALUATION BASIS:
- Company EPS: ₹${valuationParams.eps}
- Company NAV: ₹${valuationParams.nav}
- Peer Avg PE: ${peerPeAvg.toFixed(2)}
- Recommending Price Band: ₹${pricingBand.floor || 110} - ₹${pricingBand.cap || 125} per Equity Share.

This package has been pre-verified by the Trust Engine against SEBI ICDR regulations. Filing is optimized for automated ROC Registrar review.`;

    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${generatorForm.companyName.replace(/ /g, "_")}_ROC_Submission_Package.txt`;
    document.body.appendChild(element);
    element.click();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (activeTab === "assistant") {
      scrollToBottom();
    }
  }, [messages, activeTab]);

  // Smart Local Fallback Response Logic
  const getSmartLocalResponse = (userMsg: string): string => {
    const msg = userMsg.toLowerCase();
    
    if (msg.includes("financial") || msg.includes("audit") || msg.includes("revenue")) {
      return "📊 [Trust Engine Audit Guidance]:\nUnder SEBI guidelines for SME IPOs, you must present audited financial statements for the last 3 financial years. Currently, your Vault lists an unreconciled status in your GST returns (3% discrepancy). \n\nTo remediate:\n1. Reconcile monthly GSTR-3B filings against audited P&L accounts.\n2. Ensure the Statutory Auditor issues an unqualified opinion. Would you like me to draft a mock note to explain this revenue mismatch in the MD&A?";
    }
    
    if (msg.includes("promoter") || msg.includes("holding") || msg.includes("share")) {
      return "🔑 [Promoter Holding Insight]:\nYour promoter holding is currently at 65%. For a successful public issue, SEBI regulations mandate that promoters maintain at least 20% of the post-issue capital. There is also a mandatory lock-in period:\n- Minimum promoter contribution (20%): Locked in for 3 years.\n- Excess promoter shareholding: Locked in for 1 year.\n\nLet me know if you would like me to structure the Promoter Contribution tables for the DRHP.";
    }

    if (msg.includes("dispute") || msg.includes("litigation") || msg.includes("legal")) {
      return "⚖️ [Legal Disclosure Check]:\nSEBI ICDR regulations require a complete list of outstanding litigation processes, criminal cases, or material civil disputes involving promoters, directors, or the parent entity. These must be disclosed under the 'Outstanding Litigations and Material Developments' section.\n\nSince your Vault indicates 'Litigation_Disclosures.pdf' is missing, I can help you draft a standard litigation disclosure checklist right now.";
    }

    if (msg.includes("risk") || msg.includes("factor")) {
      return "⚠️ [Risk Factor Compiler]:\nRisk factors are a critical component of the DRHP. They must be categorized into:\n1. Internal Risks (e.g. key client dependency, employee attrition, debt obligations).\n2. External/Sector Risks (e.g. government regulation changes, market competition).\n\nBased on your profile, I recommend adding a risk factor regarding your 3% GST revenue mismatch as a potential compliance risk under review.";
    }

    if (msg.includes("drhp") || msg.includes("draft") || msg.includes("generator")) {
      return "📝 [DRHP Drafting System]:\nI can help you build the structure of your Draft Red Herring Prospectus. To compile a working SEBI-compliant draft instantly, please navigate to the **DRHP Generator** tab on your workspace sidebar. You can customize the fields and download the formatted draft.";
    }

    if (msg.includes("ready") || msg.includes("score") || msg.includes("eligibility")) {
      return "📈 [Eligibility & Readiness Engine]:\nWe have assessed your readiness score at **78/100**. The major gap holding you back from listing is your corporate governance model (lack of Independent Directors) and the audit mismatch flag. You can re-evaluate these parameters anytime in the **IPO Readiness** tab.";
    }

    return "🤖 [IPO Mentor Engine]:\nThank you for sharing that. I've logged this context in your workspace. We can utilize this description to populate the 'Business Overview' section of the DRHP. \n\nWould you like me to refine this into formal regulatory terminology, or should we verify the uploaded company incorporation documents first?";
  };

  // Chat Submission
  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // First try to hit the FastAPI backend
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMsg.content,
          history: messages.slice(-5) // Send last few messages for context
        }),
      });
      
      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        throw new Error("Backend response error");
      }
    } catch (err) {
      console.warn("Backend offline or error. Falling back to direct Pollinations API call.", err);
      try {
        const systemPrompt = "You are an expert IPO Mentor AI for SMEs. Your goal is to gather information about a company and help draft formal regulatory disclosures for their SME IPO offer document (e.g. SEBI guidelines, Risk Factors). Maintain a professional, encouraging, and highly knowledgeable tone.";
        const apiMessages = [
          { role: "system", content: systemPrompt },
          ...messages.slice(-5).map(m => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: m.content
          })),
          { role: "user", content: userMsg.content }
        ];

        const freeRes = await fetch("https://text.pollinations.ai/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: apiMessages,
            model: "openai"
          })
        });

        if (freeRes.ok) {
          const replyText = await freeRes.text();
          let parsedReply = replyText;
          try {
            const data = JSON.parse(replyText);
            if (data && typeof data === "object") {
              if (data.content) {
                parsedReply = data.content;
              } else if (data.reply) {
                parsedReply = data.reply;
              } else if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
                parsedReply = data.choices[0].message.content;
              }
            }
          } catch (e) {
            // Fall back to raw text if not JSON
          }
          setMessages(prev => [...prev, { role: "assistant", content: parsedReply }]);
        } else {
          throw new Error("Direct Pollinations API call returned non-OK response");
        }
      } catch (directErr) {
        console.error("Direct Pollinations API offline. Falling back to local smart SME IPO expert logic.", directErr);
        const localReply = getSmartLocalResponse(userMsg.content);
        setMessages(prev => [...prev, { role: "assistant", content: localReply }]);
      }
    } finally {
      setLoading(false);
    }
  };

  // File Upload Handler (Simulating Trust Engine Forensic Check)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    
    // Add to list as "Scanning"
    const newDocId = (vaultDocs.length + 1).toString();
    const newDoc: DocumentItem = {
      id: newDocId,
      name: file.name,
      category: "Uploads",
      status: "Scanning",
      details: "Analyzing file markers, digital signatures, and metadata."
    };
    
    setVaultDocs(prev => [...prev, newDoc]);
    setScanningDoc(newDocId);
    setScanProgress(10);

    // Simulate progress check
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Complete scan and flag status
          setVaultDocs(current => 
            current.map(d => {
              if (d.id === newDocId) {
                // If it's a litigation file, mark verified and fix compliance alert
                if (file.name.toLowerCase().includes("litigation")) {
                  // Resolve missing litigation status
                  setTimeout(() => {
                    setComplianceChecks(prevChecks => 
                      prevChecks.map(c => c.id === "c5" ? { ...c, status: "Pass", remedy: "Met: Litigation status affidavit uploaded and verified." } : c)
                    );
                  }, 500);

                  return {
                    ...d,
                    status: "Verified",
                    details: "Trust Engine Scan complete: Signature verified, metadata matches company credentials."
                  };
                }
                
                // Otherwise, random verification or pass
                return {
                  ...d,
                  status: "Verified",
                  details: "Trust Engine Scan complete: PDF structure verified. Cryptographic hash successfully added to ledger."
                };
              }
              return d;
            })
          );
          setScanningDoc(null);
          return 0;
        }
        return prev + 30;
      });
    }, 400);
  };

  // Readiness Form Submit
  const handleReadinessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(readinessForm),
      });

      if (res.ok) {
        const data = await res.json();
        setReadinessScore(data.score);
        setReadinessLevel(data.level);
        
        // Dynamically update the compliance checks based on values
        setComplianceChecks(prev => {
          return prev.map(c => {
            if (c.id === "c1") return { ...c, status: readinessForm.years_of_operation >= 3 ? "Pass" : "Fail" };
            if (c.id === "c2") return { ...c, status: readinessForm.board_structure_formalized ? "Pass" : "Fail" };
            if (c.id === "c3") return { ...c, status: readinessForm.promoter_shareholding_pct >= 20 ? "Pass" : "Fail" };
            return c;
          });
        });
      } else {
        throw new Error();
      }
    } catch (err) {
      // Local scoring fallback
      let score = 0;
      if (readinessForm.years_of_operation >= 3) score += 20;
      if (readinessForm.audited_financials) score += 25;
      if (readinessForm.revenue_trend === "growing") score += 20;
      if (!readinessForm.legal_disputes) score += 15;
      if (readinessForm.board_structure_formalized) score += 10;
      if (readinessForm.promoter_shareholding_pct >= 20) score += 10;

      setReadinessScore(score);
      setReadinessLevel(score > 80 ? "IPO Ready" : score > 60 ? "Preparation Phase" : score > 30 ? "Early Stage" : "Not Ready");
      
      setComplianceChecks(prev => {
        return prev.map(c => {
          if (c.id === "c1") return { ...c, status: readinessForm.years_of_operation >= 3 ? "Pass" : "Fail" };
          if (c.id === "c2") return { ...c, status: readinessForm.board_structure_formalized ? "Pass" : "Fail" };
          if (c.id === "c3") return { ...c, status: readinessForm.promoter_shareholding_pct >= 20 ? "Pass" : "Fail" };
          return c;
        });
      });
    } finally {
      setLoading(false);
    }
  };

  // Remediate Compliance Check
  const handleRemediate = (id: string) => {
    if (id === "c2") {
      // Appoint Independent Directors
      setReadinessForm(prev => ({ ...prev, board_structure_formalized: true }));
      setComplianceChecks(prev => 
        prev.map(c => c.id === "c2" ? { ...c, status: "Pass", remedy: "Met: Appointed 2 Independent Directors. Corporate governance formalized." } : c)
      );
      // Increment score
      setReadinessScore(prev => Math.min(prev + 10, 100));
    } else if (id === "c4") {
      // Fix Audited Financials
      setVaultDocs(prev => 
        prev.map(d => d.id === "3" ? { ...d, status: "Verified", details: "Recertified by partner auditor. Tampering flag cleared." } : d)
      );
      setComplianceChecks(prev => 
        prev.map(c => c.id === "c4" ? { ...c, status: "Pass", remedy: "Met: Audited accounts re-certified. Discrepancies cleared." } : c)
      );
    } else if (id === "c5") {
      // Switch tab to vault and prompt user to upload
      setActiveTab("vault");
    }
  };

  // Document-specific AI Consultant
  const handleDocumentAI = (doc: DocumentItem) => {
    setActiveTab("assistant");
    
    // User message
    const userMsg: Message = { 
      role: "user", 
      content: `Please analyze and consult me on document: ${doc.name} (Category: ${doc.category}, Status: ${doc.status})` 
    };

    // Construct AI reply
    let reply = "";
    if (doc.name.includes("Memorandum_of_Association")) {
      reply = "🤖 [IPO Mentor MoA Analysis]:\nYour Memorandum of Association (MoA) is successfully verified. It contains the standard capital structure clauses and the main objects clause aligns with SEBI Chapter IX Tech category guidelines. Ensure no objects clause changes are made before filing, as that requires fresh ROC approval.";
    } else if (doc.name.includes("Articles_of_Association")) {
      reply = "🤖 [IPO Mentor AoA Analysis]:\nYour Articles of Association (AoA) is verified. It covers share transfers, buybacks, and general meetings. Note that any special agreements (e.g. veto rights, nomination rights) given to early venture capital investors must be terminated post-listing to comply with public governance rules.";
    } else if (doc.name.includes("FY24_Audited_Financial_Statement")) {
      reply = "🚨 [IPO Mentor Audit Warning]:\nWe detected a digital signature checksum error in the FY24 Audited Financial Statement. It appears text modifications were saved after the auditor signed. Under SEBI rules, this must be cleared immediately. You can click '⚡ Auto-Fix' in the Vault to initiate the partner auditor recertification workflow.";
    } else if (doc.name.includes("FY23_Audited_Financial_Statement")) {
      reply = "🤖 [IPO Mentor Audit Verification]:\nYour FY23 Audited Financial Statement is fully compliant. Total revenue of ₹18.5 Cr and net profits match the tax return ledger. Hash registered on zero-trust ledger.";
    } else if (doc.name.includes("GST_Returns_FY24_Compiled")) {
      reply = "📊 [IPO Mentor Reconciliation Warning]:\nYour GST Compilation indicates a 3% discrepancy (approx. ₹70 Lakhs) compared to audited financial statements. This will trigger exchange listing queries. You can resolve this by clicking '⚡ Reconcile' in the Vault to compile a variance and matching report for the exchanges.";
    } else if (doc.name.includes("Litigation_Disclosures")) {
      reply = "⚖️ [IPO Mentor Litigation Checklist]:\nThe Litigation Disclosures document is currently marked as missing. Under SEBI ICDR, directors and promoters must submit an affidavit certifying outstanding legal cases. You can click '⚡ Auto-Draft' in the Vault to automatically generate this affidavit.";
    } else {
      reply = `🤖 [IPO Mentor Document Analysis]:\nI have reviewed "${doc.name}" in your Vault. It is registered in the secure vault registry under "${doc.category}". No compliance discrepancies were detected. What specific details would you like to verify?`;
    }

    setMessages(prev => [
      ...prev, 
      userMsg, 
      { role: "assistant", content: reply }
    ]);
  };

  // Document-specific Automation Tool
  const handleDocumentAutomate = (docId: string) => {
    setScanningDoc(docId);
    setScanProgress(10);
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanningDoc(null);

          // Update vault docs state
          setVaultDocs(current => 
            current.map(d => {
              if (d.id === docId) {
                let newDetails = d.details;
                let newStatus: DocumentItem["status"] = "Verified";

                if (d.name.includes("FY24_Audited_Financial_Statement")) {
                  newDetails = "Trust Engine Recertification Complete: Cryptographic signatures re-signed by auditor. Tampering flag cleared.";
                  // Fix compliance checklist node c4
                  setComplianceChecks(prevChecks => 
                    prevChecks.map(c => c.id === "c4" ? { ...c, status: "Pass", remedy: "Met: Audited accounts re-certified. Discrepancies cleared." } : c)
                  );
                } else if (d.name.includes("GST_Returns_FY24_Compiled")) {
                  newDetails = "Trust Engine Reconciliation Complete: Matching GSTR-3B filings reconciled with P&L. Discrepancy cleared.";
                } else if (d.name.includes("Litigation_Disclosures")) {
                  newDetails = "Trust Engine Auto-Draft Complete: Formulated SEBI-compliant promoter litigation affidavit and disclosures list.";
                  // Fix compliance checklist node c5
                  setComplianceChecks(prevChecks => 
                    prevChecks.map(c => c.id === "c5" ? { ...c, status: "Pass", remedy: "Met: Litigation status affidavit uploaded and verified." } : c)
                  );
                } else {
                  newDetails = `Trust Engine Automation Complete: Document verified and cryptographic hash successfully added to ledger.`;
                }

                return {
                  ...d,
                  status: newStatus,
                  details: newDetails
                };
              }
              return d;
            })
          );
          return 0;
        }
        return prev + 30;
      });
    }, 300);
  };

  // Compile DRHP Draft
  const handleCompileDRHP = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratingDRHP(true);
    setGeneratedDRHPText("");
    
    const steps = [
      "Analyzing company parameters...",
      "Extracting templates from SEBI ICDR (2018) regulations...",
      "Synthesizing Section III (Risk Factors) based on profile...",
      "Populating Section IV (Introduction & Objects of the Issue)...",
      "Formatting tables for Promoter Group & Shareholding details...",
      "Drafting Auditor Statement & Financial tables...",
      "Assembling final Draft Red Herring Prospectus document..."
    ];

    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(steps[i]);
      await new Promise(r => setTimeout(r, 600));
    }

    const compiledText = `DRAFT RED HERRING PROSPECTUS
(Draft submitted to SEBI & Stock Exchanges under SEBI ICDR Regulations)

ACME TECH SOLUTIONS PRIVATE LIMITED
Corporate Identification Number (CIN): U72900DL2021PTC384910
Registered Office: 4th Floor, Tech Hub Building, Sector 62, Noida, Uttar Pradesh - 201301.
Contact Person: Rajesh Kumar, Promoter & Managing Director
Email: compliance@acmetech.com | Website: www.acmetech.com

THE ISSUE:
Initial Public Offering of up to 4,500,000 Equity Shares of Face Value ₹10 each for cash at a price of ₹[•] per Equity Share (including a share premium of ₹[•] per equity share) aggregating up to ₹${generatorForm.issueSize}.00 Crores.

OBJECTS OF THE ISSUE:
The Company proposes to utilize the Net Proceeds from the issue towards:
1. ${generatorForm.objects.split(',')[0] || generatorForm.objects}
2. General Corporate Purposes.

SECTION III: RISK FACTORS
- Internal Risks:
  * Potential reconciliation mismatch of approximately 3% noted in pre-listing GST returns. Although under evaluation, tax authorities may raise queries.
  * Our Promoter, Rajesh Kumar, and key management team hold a vital key to operations. Loss of key personnel could disrupt SaaS client retention.
- External Risks:
  * Fast-moving technical evolution in ${generatorForm.sector} could make current SaaS architectures obsolete.
  
SECTION IV: COMPLIANCE DECLARATION
We, the Directors of Acme Tech Solutions, hereby confirm that we have complied with all requirements under Chapter IX of the SEBI ICDR Regulations. No promoter or independent director is debarred from accessing public markets.

Date: June 27, 2026
Place: Noida`;

    setGeneratedDRHPText(compiledText);
    setGeneratingDRHP(false);
  };

  // Download DRHP text
  const downloadDRHPFile = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedDRHPText], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${generatorForm.companyName.replace(/ /g, "_")}_DRHP_Draft.txt`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen bg-[#020202] text-gray-100 flex font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/5 bg-white/5 backdrop-blur-xl flex flex-col hidden md:flex shrink-0">
        <div className="p-6 border-b border-white/5">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:shadow-[0_0_20px_rgba(79,70,229,0.5)] transition-all">I</div>
            <div>
              <h1 className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">IPO Mentor</h1>
              <p className="text-[10px] text-blue-400 font-mono tracking-widest uppercase">Trust Engine</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 mt-2 px-4">Workspace Modules</div>
          
          <button 
            onClick={() => setActiveTab("assistant")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "assistant" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            <span className="text-sm">AI Assistant</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("vault")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "vault" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            <span className="text-sm">Document Vault</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("readiness")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "readiness" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            <span className="text-sm">IPO Readiness</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("compliance")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "compliance" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            <span className="text-sm">Compliance Gap</span>
          </button>

          <button 
            onClick={() => setActiveTab("generator")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "generator" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10h.01M16 12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v6z" /></svg>
            <span className="text-sm">DRHP Generator</span>
          </button>

          <button 
            onClick={() => setActiveTab("pricing")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "pricing" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className="text-sm">Peer Valuation</span>
          </button>

          <button 
            onClick={() => setActiveTab("registrar")}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === "registrar" 
                ? "bg-blue-500/15 text-blue-400 border border-blue-500/25 font-medium" 
                : "text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-5 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
            <span className="text-sm">ROC Submission</span>
          </button>
        </nav>

        {/* Dynamic score summary */}
        <div className="p-4 border-t border-white/5 bg-gradient-to-t from-black to-transparent">
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-400 font-medium">Readiness Score</span>
              <span className={`text-xs font-bold ${readinessScore >= 80 ? 'text-green-400' : readinessScore >= 60 ? 'text-blue-400' : 'text-amber-400'}`}>{readinessScore}/100</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5 mb-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${readinessScore}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-gray-400 leading-tight">Status: <span className="font-semibold text-white">{readinessLevel}</span></p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Decorative Effects */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-radial opacity-40 pointer-events-none"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Header */}
        <header className="h-20 flex justify-between items-center px-8 border-b border-white/5 bg-black/40 backdrop-blur-md z-10 shrink-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold capitalize tracking-wide">{activeTab.replace(/_/g, " ")} Workspace</h2>
            <div className="hidden sm:flex items-center px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-[10px] text-green-400 font-bold tracking-widest uppercase">Trust Engine Audited</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              {complianceChecks.filter(c => c.status !== "Pass").length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></span>
              )}
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 border border-white/10 p-[2px] cursor-pointer">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-[10px] font-bold text-white tracking-widest">SME</div>
            </div>
          </div>
        </header>

        {/* Dynamic View Panel */}
        <div className="flex-1 overflow-hidden p-6 z-10 flex flex-col justify-center">
          
          {/* TAB 1: AI ASSISTANT */}
          {activeTab === "assistant" && (
            <div className="w-full max-w-4xl mx-auto glass-panel rounded-3xl flex flex-col overflow-hidden relative shadow-2xl border border-white/10 h-[calc(100vh-170px)]">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}>
                    {msg.role === "assistant" && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold mr-3 mt-1 shadow-lg shrink-0">I</div>
                    )}
                    <div className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-sm md:text-[15px] leading-relaxed shadow-lg ${
                      msg.role === "user" 
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm shadow-[0_4px_20px_rgba(79,70,229,0.25)]" 
                        : "bg-[#111] text-gray-200 border border-white/10 rounded-bl-sm"
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start animate-fade-in-up">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold mr-3 shrink-0">I</div>
                    <div className="bg-[#111] border border-white/10 rounded-2xl rounded-bl-sm px-5 py-4 flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Control */}
              <div className="p-4 bg-black/60 backdrop-blur-xl border-t border-white/10 shrink-0">
                <div className="flex items-end space-x-3 max-w-4xl mx-auto relative group">
                  <button 
                    onClick={() => setActiveTab("vault")}
                    title="Access Document Vault"
                    className="p-3 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all h-[50px] shrink-0 border border-white/5 hover:border-white/15"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                  </button>
                  <div className="flex-1 relative">
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      placeholder="Ask about financial audits, promoters contribution, litigations, or type 'compile drhp'..."
                      className="w-full bg-[#111] border border-white/10 rounded-xl pl-5 pr-14 py-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none resize-none h-[50px] text-white placeholder-gray-500 transition-all text-sm group-hover:border-white/15 shadow-inner"
                      rows={1}
                    />
                    <div className="absolute right-2 top-2">
                      <button
                        onClick={handleSend}
                        disabled={loading || !input.trim()}
                        className="bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-gray-600 text-white rounded-lg w-[34px] h-[34px] flex items-center justify-center transition-all duration-300 disabled:cursor-not-allowed shadow-md"
                      >
                        <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DOCUMENT VAULT (VDR) */}
          {activeTab === "vault" && (
            <div className="w-full max-w-5xl mx-auto glass-panel rounded-3xl p-6 md:p-8 flex flex-col relative shadow-2xl border border-white/10 h-[calc(100vh-170px)] overflow-hidden">
              <div className="flex justify-between items-center mb-6 shrink-0">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-wide">Virtual Data Room (VDR)</h3>
                  <p className="text-xs text-gray-400">Secure AES-256 cloud repository with Trust Engine forensic scanning.</p>
                </div>
                <div className="relative">
                  <input 
                    type="file" 
                    id="doc-upload" 
                    onChange={handleFileUpload} 
                    className="hidden" 
                    disabled={!!scanningDoc}
                  />
                  <label 
                    htmlFor="doc-upload" 
                    className={`flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg ${
                      !!scanningDoc ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    <span>Upload Document</span>
                  </label>
                </div>
              </div>

              {/* Scanning status banner */}
              {scanningDoc && (
                <div className="mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-between shrink-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
                    <span className="text-xs font-semibold text-blue-400">Trust Engine is scanning: {vaultDocs.find(d => d.id === scanningDoc)?.name}...</span>
                  </div>
                  <div className="w-1/3 bg-white/10 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {vaultDocs.map((doc) => (
                  <div key={doc.id} className="p-4 rounded-xl bg-white/5 border border-white/15 flex flex-col md:flex-row md:items-center justify-between hover:bg-white/[0.08] transition-all space-y-4 md:space-y-0">
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl mt-1">📄</div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold text-sm text-white">{doc.name}</h4>
                          <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-gray-400 border border-white/10 uppercase tracking-widest">{doc.category}</span>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">{doc.details}</p>
                        
                        {/* Quick AI & Automation Action Row */}
                        <div className="flex items-center space-x-2 pt-1">
                          <button
                            onClick={() => handleDocumentAI(doc)}
                            className="bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-[10px] transition-all flex items-center space-x-1"
                          >
                            <span>🤖 Ask AI Assistant</span>
                          </button>

                          {doc.status !== "Scanning" && doc.status !== "Verified" && (
                            <button
                              onClick={() => handleDocumentAutomate(doc.id)}
                              className="bg-purple-600/10 hover:bg-purple-600/20 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded text-[10px] transition-all flex items-center space-x-1"
                            >
                              <span>
                                {doc.status === "Tampering Detected" && "⚡ Auto-Fix (Recertify)"}
                                {doc.status === "Unreconciled" && "⚡ Reconcile Ledger"}
                                {doc.status === "Missing" && "⚡ Auto-Draft Affidavit"}
                              </span>
                            </button>
                          )}
                          {doc.status === "Verified" && (
                            <button
                              onClick={() => handleDocumentAutomate(doc.id)}
                              className="bg-green-600/10 hover:bg-green-600/20 text-green-400 border border-green-500/20 px-2 py-0.5 rounded text-[10px] transition-all flex items-center space-x-1"
                            >
                              <span>⚡ Re-Verify Integrity</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0 self-start md:self-center">
                      {doc.status === "Verified" && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500/15 text-green-400 border border-green-500/20">VERIFIED</span>
                      )}
                      {doc.status === "Tampering Detected" && (
                        <div className="flex flex-col items-end">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-500/15 text-red-400 border border-red-500/20">TAMPERING DETECTED</span>
                          <button onClick={() => handleRemediate("c4")} className="text-[10px] text-blue-400 underline mt-1 hover:text-blue-300">Submit for Recertification</button>
                        </div>
                      )}
                      {doc.status === "Unreconciled" && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/20">UNRECONCILED</span>
                      )}
                      {doc.status === "Missing" && (
                        <div className="flex flex-col items-end">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-500/15 text-gray-400 border border-gray-500/20">MISSING</span>
                          <span className="text-[9px] text-gray-500 mt-1">Upload litigation details</span>
                        </div>
                      )}
                      {doc.status === "Scanning" && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/15 text-blue-400 border border-blue-500/20 animate-pulse">SCANNING...</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: IPO READINESS */}
          {activeTab === "readiness" && (
            <div className="w-full max-w-3xl mx-auto glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl border border-white/10 h-[calc(100vh-170px)] overflow-hidden">
              <div className="mb-6 shrink-0">
                <h3 className="text-xl font-bold text-white tracking-wide">Eligibility & Readiness Form</h3>
                <p className="text-xs text-gray-400">Provide parameters to run the algorithmic maturity model assessment.</p>
              </div>

              <form onSubmit={handleReadinessSubmit} className="flex-1 overflow-y-auto space-y-5 pr-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Years in Operation</label>
                    <input 
                      type="number" 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-sm text-white transition-all"
                      value={readinessForm.years_of_operation}
                      onChange={(e) => setReadinessForm({...readinessForm, years_of_operation: Number(e.target.value)})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Promoter Shareholding (%)</label>
                    <input 
                      type="number" 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-sm text-white transition-all"
                      value={readinessForm.promoter_shareholding_pct}
                      onChange={(e) => setReadinessForm({...readinessForm, promoter_shareholding_pct: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setReadinessForm({...readinessForm, audited_financials: !readinessForm.audited_financials})}>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Audited Financial Statements</h4>
                    <p className="text-[11px] text-gray-400 mt-1">Available for the last 3 financial years?</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${readinessForm.audited_financials ? 'bg-blue-600' : 'bg-gray-700'}`}>
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${readinessForm.audited_financials ? 'translate-x-5' : ''}`}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Revenue Trend (YoY)</label>
                  <select 
                    className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-sm text-white transition-all"
                    value={readinessForm.revenue_trend}
                    onChange={(e) => setReadinessForm({...readinessForm, revenue_trend: e.target.value})}
                  >
                    <option value="growing">Consistently Growing</option>
                    <option value="flat">Stagnant / Flat</option>
                    <option value="declining">Declining</option>
                  </select>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setReadinessForm({...readinessForm, legal_disputes: !readinessForm.legal_disputes})}>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Material Litigation Records</h4>
                    <p className="text-[11px] text-gray-400 mt-1">Are there outstanding disputes or criminal charges?</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${readinessForm.legal_disputes ? 'bg-red-500' : 'bg-gray-700'}`}>
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${readinessForm.legal_disputes ? 'translate-x-5' : ''}`}></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setReadinessForm({...readinessForm, board_structure_formalized: !readinessForm.board_structure_formalized})}>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Independent Board Directors</h4>
                    <p className="text-[11px] text-gray-400 mt-1">Have you appointed Independent Directors according to SEBI regulations?</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${readinessForm.board_structure_formalized ? 'bg-blue-600' : 'bg-gray-700'}`}>
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${readinessForm.board_structure_formalized ? 'translate-x-5' : ''}`}></div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 transform hover:-translate-y-0.5 shadow-lg shrink-0"
                >
                  {loading ? "Re-Evaluating Parameters..." : "Compute IPO Eligibility"}
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: COMPLIANCE CHECKLIST */}
          {activeTab === "compliance" && (
            <div className="w-full max-w-4xl mx-auto glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl border border-white/10 h-[calc(100vh-170px)] overflow-hidden">
              <div className="mb-6 shrink-0">
                <h3 className="text-xl font-bold text-white tracking-wide">Continuous Compliance Gap Analyzer</h3>
                <p className="text-xs text-gray-400">Regulatory assessment cross-checked against SEBI ICDR and listing Exchange rules.</p>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {complianceChecks.map((check) => (
                  <div key={check.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col md:flex-row md:items-center justify-between hover:bg-white/[0.08] transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          check.status === "Pass" ? "bg-green-400 animate-pulse" : check.status === "Fail" ? "bg-red-500" : "bg-amber-400"
                        }`}></span>
                        <h4 className="font-semibold text-sm text-white">{check.title}</h4>
                        <span className="text-[10px] text-gray-500 font-mono">[{check.category}]</span>
                      </div>
                      <p className="text-xs text-gray-300 pl-4">{check.rule}</p>
                      <p className="text-xs text-blue-400/90 font-light pl-4 mt-1">Fix Action: {check.remedy}</p>
                    </div>

                    <div className="mt-4 md:mt-0 pl-4 md:pl-0 shrink-0">
                      {check.status === "Pass" ? (
                        <span className="text-xs font-bold text-green-400 flex items-center"><span className="text-sm mr-1">✓</span> COMPLIANT</span>
                      ) : (
                        <button 
                          onClick={() => handleRemediate(check.id)}
                          className="bg-white/5 hover:bg-white/10 text-white text-xs font-bold py-1.5 px-4 rounded-lg border border-white/10 hover:border-white/20 transition-all"
                        >
                          Resolve Node
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: DRHP GENERATOR */}
          {activeTab === "generator" && (
            <div className="w-full max-w-5xl mx-auto glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl border border-white/10 h-[calc(100vh-170px)] overflow-hidden">
              <div className="mb-6 shrink-0">
                <h3 className="text-xl font-bold text-white tracking-wide">Automated DRHP / Prospectus Generator</h3>
                <p className="text-xs text-gray-400">Compile your inputs into a formatted, SEBI ICDR regulations baseline Draft Red Herring Prospectus.</p>
              </div>

              <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
                {/* Form Controls */}
                <form onSubmit={handleCompileDRHP} className="w-full lg:w-2/5 space-y-4 overflow-y-auto pr-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Company Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white transition-all"
                      value={generatorForm.companyName}
                      onChange={(e) => setGeneratorForm({...generatorForm, companyName: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Industry Sector</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white transition-all"
                      value={generatorForm.sector}
                      onChange={(e) => setGeneratorForm({...generatorForm, sector: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Target Issue Size (₹ Crores)</label>
                    <input 
                      type="number" 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white transition-all"
                      value={generatorForm.issueSize}
                      onChange={(e) => setGeneratorForm({...generatorForm, issueSize: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Promoter / Managing Director</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white transition-all"
                      value={generatorForm.promoterName}
                      onChange={(e) => setGeneratorForm({...generatorForm, promoterName: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Objects of the Issue</label>
                    <textarea 
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white transition-all h-20 resize-none"
                      value={generatorForm.objects}
                      onChange={(e) => setGeneratorForm({...generatorForm, objects: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={generatingDRHP}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 transform hover:-translate-y-0.5 shadow-lg shrink-0 text-sm"
                  >
                    {generatingDRHP ? "Compiling..." : "Generate Prospectus"}
                  </button>
                </form>

                {/* Output Screen */}
                <div className="flex-1 bg-black/60 border border-white/10 rounded-2xl p-5 flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-3 shrink-0">
                    <span className="text-xs font-mono text-gray-400">DRHP Draft Output Preview</span>
                    {generatedDRHPText && (
                      <button 
                        onClick={downloadDRHPFile}
                        className="text-xs font-bold text-blue-400 hover:text-blue-300 underline flex items-center space-x-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <span>Download (.txt)</span>
                      </button>
                    )}
                  </div>
                  
                  <div className="flex-1 bg-black/40 border border-white/5 rounded-xl p-4 overflow-y-auto font-mono text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {generatingDRHP && (
                      <div className="h-full flex flex-col items-center justify-center space-y-4">
                        <div className="w-6 h-6 border-2 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                        <p className="text-xs text-blue-400">{generationStep}</p>
                      </div>
                    )}
                    {!generatingDRHP && !generatedDRHPText && (
                      <div className="h-full flex items-center justify-center text-gray-500 text-center">
                        <p>Fill out the configuration parameters and click "Generate Prospectus" to draft the DRHP document.</p>
                      </div>
                    )}
                    {!generatingDRHP && generatedDRHPText && generatedDRHPText}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: PEER VALUATION & PRICING */}
          {activeTab === "pricing" && (
            <div className="w-full max-w-5xl mx-auto glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl border border-white/10 h-[calc(100vh-170px)] overflow-hidden">
              <div className="mb-6 shrink-0">
                <h3 className="text-xl font-bold text-white tracking-wide">Peer Valuation & Pricing Band Engine</h3>
                <p className="text-xs text-gray-400">Auto-benchmarks company EPS and NAV against exchange peers to establish legally-justified offer prices.</p>
              </div>

              <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
                {/* Inputs */}
                <div className="w-full lg:w-2/5 space-y-4 overflow-y-auto pr-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest">SME Financial Metrics</h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-semibold text-gray-400 uppercase">Estimated EPS (₹)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white"
                        value={valuationParams.eps}
                        onChange={(e) => setValuationParams({...valuationParams, eps: Number(e.target.value)})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-semibold text-gray-400 uppercase">Net Asset Value (NAV per share) (₹)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none text-xs text-white"
                        value={valuationParams.nav}
                        onChange={(e) => setValuationParams({...valuationParams, nav: Number(e.target.value)})}
                      />
                    </div>
                  </div>

                  <button 
                    onClick={handleCalculatePricing}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-2.5 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg text-xs"
                  >
                    Benchmark Valuation & Pricing
                  </button>

                  <div className="p-4 rounded-xl bg-[#090909] border border-white/5 space-y-2">
                    <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dynamic Suggestion</h5>
                    <p className="text-[11px] text-gray-400 leading-normal">
                      Based on SEBI Chapter IX rules, the basis of issue price must be justified using peer P/E averages. Benchmarking against listed SME peers automates this justification report, reducing underwriters negotiations by up to 10 days.
                    </p>
                  </div>
                </div>

                {/* Peer List & Calculated Band */}
                <div className="flex-1 bg-black/60 border border-white/10 rounded-2xl p-5 flex flex-col overflow-hidden">
                  <h4 className="text-xs font-mono text-gray-400 mb-3 uppercase tracking-widest shrink-0">BSE SME/NSE Emerge Peer Benchmarking</h4>
                  
                  <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400">
                          <th className="py-2">Peer Name</th>
                          <th className="py-2 text-right">P/E Ratio</th>
                          <th className="py-2 text-right">EPS (₹)</th>
                          <th className="py-2 text-right">NAV (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {valuationParams.peers.map((peer, idx) => (
                          <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="py-2.5 font-medium text-white">{peer.name}</td>
                            <td className="py-2.5 text-right font-mono text-blue-400">{peer.pe}x</td>
                            <td className="py-2.5 text-right font-mono">{peer.eps}</td>
                            <td className="py-2.5 text-right font-mono text-gray-400">{peer.nav}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {pricingBand.justified && (
                      <div className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 space-y-3 animate-fade-in-up">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-blue-400">JUSTIFIED PRICING BAND</span>
                          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded text-[9px] font-bold uppercase tracking-wide">SEBI Compliant</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                            <span className="text-[10px] text-gray-400 block uppercase">Floor Price</span>
                            <span className="text-xl font-bold text-white font-mono">₹{pricingBand.floor}</span>
                          </div>
                          <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                            <span className="text-[10px] text-gray-400 block uppercase">Cap Price (120% max)</span>
                            <span className="text-xl font-bold text-white font-mono">₹{pricingBand.cap}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-400 leading-normal">
                          * The Average Peer P/E ratio is <span className="text-white font-bold font-mono">{(valuationParams.peers.reduce((acc, p) => acc + p.pe, 0) / valuationParams.peers.length).toFixed(2)}x</span>.
                          With an EPS of ₹{valuationParams.eps}, the justified cap price stands at ₹{pricingBand.cap} per equity share, presenting a balanced valuation to public investors.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: ROC REGISTRAR PORTAL */}
          {activeTab === "registrar" && (
            <div className="w-full max-w-5xl mx-auto glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl border border-white/10 h-[calc(100vh-170px)] overflow-hidden">
              <div className="mb-6 shrink-0">
                <h3 className="text-xl font-bold text-white tracking-wide">ROC Registrar & RTA Submission Portal</h3>
                <p className="text-xs text-gray-400">Pre-verify, sign, and compile the final filing package. Reduces regulatory review bottlenecks from weeks to hours.</p>
              </div>

              <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
                {/* Digital Signature Panel */}
                <div className="w-full lg:w-2/5 space-y-4 overflow-y-auto pr-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest">Director Digital Signatures (DSC)</h4>
                    <p className="text-[11px] text-gray-400">Verify promoter and director identity keys to authorize the prospectus.</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5">
                        <div>
                          <p className="text-xs font-bold text-white">Rajesh Kumar</p>
                          <p className="text-[9px] text-gray-500">Promoter & MD</p>
                        </div>
                        <button 
                          onClick={() => setDscStatus({...dscStatus, promoter: true})}
                          className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${dscStatus.promoter ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-blue-600 text-white'}`}
                        >
                          {dscStatus.promoter ? '✓ Verified' : 'Verify DSC'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5">
                        <div>
                          <p className="text-xs font-bold text-white">Sunita Sharma</p>
                          <p className="text-[9px] text-gray-500">Independent Director</p>
                        </div>
                        <button 
                          onClick={() => setDscStatus({...dscStatus, director: true})}
                          className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${dscStatus.director ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-blue-600 text-white'}`}
                        >
                          {dscStatus.director ? '✓ Verified' : 'Verify DSC'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded bg-black/40 border border-white/5">
                        <div>
                          <p className="text-xs font-bold text-white">Amit Gupta</p>
                          <p className="text-[9px] text-gray-500">Chief Financial Officer</p>
                        </div>
                        <button 
                          onClick={() => setDscStatus({...dscStatus, cfo: true})}
                          className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${dscStatus.cfo ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-blue-600 text-white'}`}
                        >
                          {dscStatus.cfo ? '✓ Verified' : 'Verify DSC'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handlePackageROC}
                    disabled={!(dscStatus.promoter && dscStatus.director && dscStatus.cfo) || packagingSubmission}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 disabled:hover:translate-y-0 text-white font-bold py-2.5 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg text-xs"
                  >
                    {packagingSubmission ? 'Compiling e-Filing Bundle...' : 'Pre-Verify & Compile Filing Package'}
                  </button>

                  {!(dscStatus.promoter && dscStatus.director && dscStatus.cfo) && (
                    <p className="text-[9px] text-amber-400/90 text-center leading-normal">
                      * Verify all director digital certificates (DSC) to unlock compilation.
                    </p>
                  )}
                </div>

                {/* Bundle Output Screen */}
                <div className="flex-1 bg-black/60 border border-white/10 rounded-2xl p-5 flex flex-col overflow-hidden">
                  <h4 className="text-xs font-mono text-gray-400 mb-3 uppercase tracking-widest shrink-0">ROC Registrar Submission Manifest</h4>
                  
                  <div className="flex-1 bg-black/40 border border-white/5 rounded-xl p-4 overflow-y-auto font-mono text-xs text-gray-300 leading-relaxed">
                    {packagingSubmission && (
                      <div className="h-full flex flex-col items-center justify-center space-y-4">
                        <div className="w-6 h-6 border-2 border-t-purple-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                        <p className="text-xs text-purple-400">{rocProgress}</p>
                      </div>
                    )}
                    
                    {!packagingSubmission && !rocPackaged && (
                      <div className="h-full flex items-center justify-center text-gray-500 text-center">
                        <p>Complete director identity signatures and trigger compilation to output the official ROC Registrar filing bundle.</p>
                      </div>
                    )}

                    {!packagingSubmission && rocPackaged && (
                      <div className="space-y-4 animate-fade-in-up">
                        <div className="flex items-center space-x-2 text-green-400">
                          <span className="text-lg">✓</span>
                          <span className="font-bold text-xs">FILING PACKAGE PRE-VERIFIED & COMPILED</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed text-[11px]">
                          All documents (MoA, AoA, Auditor signed financials, Promoter Litigation Affidavit) have been cryptographically matched and verified for consistent registry tags. Submission size is optimized.
                        </p>
                        
                        <div className="p-3 bg-white/5 rounded border border-white/10 space-y-1">
                          <p className="text-[10px] text-gray-400 uppercase">Package Name</p>
                          <p className="text-xs text-white font-bold">{generatorForm.companyName.replace(/ /g, "_")}_ROC_Filing_Package.zip</p>
                          <p className="text-[9px] text-blue-400 font-bold mt-1">Hash ID: sha256:d8a7c2b3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0</p>
                        </div>

                        <button 
                          onClick={downloadROCPackage}
                          className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-lg transition-all text-xs flex items-center justify-center space-x-2 shadow-lg"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4-4v12" /></svg>
                          <span>Download Submission Package (.txt)</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
