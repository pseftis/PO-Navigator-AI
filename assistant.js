/* Context-aware, evidence-first assistant layer for the public prototype. */
(() => {
  const memory = { lastIntent: null, lastQuestion: "", turns: [] };
  const official = {
    nseEligibility: "https://www.nseindia.com/static/companies-listing/raising-capital-public-issues-emerge-eligibility-criteria",
    nseProcess: "https://www.nseindia.com/static/companies-listing/raising-capital-public-issues-emerge-requirements-and-process",
    sebiFaq: "https://www.sebi.gov.in/sebi_data/faqfiles/may-2025/1747290561386.pdf"
  };
  const stop = new Set("a an the is are was were be been to of for and or in on at by with from it this that i we you my our your can could should would do does did what why how when where which tell explain please about".split(" "));
  const tokenize = q => q.toLowerCase().replace(/[^a-z0-9₹.%\s-]/g," ").split(/\s+/).filter(x=>x&&!stop.has(x));
  const has = (tokens, words) => words.some(w => tokens.includes(w) || tokens.some(t => t.startsWith(w)));
  const money = n => `₹${Number(n).toLocaleString("en-IN",{maximumFractionDigits:2})}`;
  function currentPage(){ return (location.hash.slice(1)||"dashboard"); }
  function checklist(items){ return items.map((x,i)=>`${i+1}. ${x}`).join("\n"); }
  function identify(q,t){
    const intents=[
      ["eligibility",["eligible","eligibility","qualify","criteria","nse","emerge","bse"]],
      ["documents",["document","documents","upload","vault","paper","certificate","required"]],
      ["drhp",["drhp","prospectus","offer","draft","section","disclosure"]],
      ["timeline",["timeline","time","weeks","months","delay","fast","quick"]],
      ["cost",["cost","fees","expense","budget","price","charge"]],
      ["readiness",["readiness","score","ready","priority","next","start"]],
      ["financial",["financial","revenue","profit","ebitda","pat","restated","audit"]],
      ["variance",["variance","mismatch","difference","gst","reconcile"]],
      ["risk",["risk","risks","factor","litigation","material"]],
      ["valuation",["valuation","multiple","peer","pe","p/e","ev","ebitda"]],
      ["dilution",["dilution","shares","holding","promoter","cap","table"]],
      ["objects",["objects","proceeds","funds","utilisation","utilization"]],
      ["review",["merchant","banker","auditor","lawyer","counsel","review","approve"]],
      ["filing",["filing","file","exchange","observation","roc","response"]],
      ["security",["secure","security","privacy","confidential","encryption","data"]],
      ["definition",["meaning","define","fullform","full","form"]]
    ];
    let ranked=intents.map(([name,words])=>({name,score:words.reduce((s,w)=>s+(q.toLowerCase().includes(w)?2:0)+(t.includes(w)?2:0),0)})).sort((a,b)=>b.score-a.score);
    return ranked[0].score?ranked[0].name:(memory.lastIntent&&q.split(/\s+/).length<5?memory.lastIntent:"general");
  }
  function respond(intent,q,t){
    const page=currentPage();
    if(/hello|^hi\b|^hey\b/i.test(q)) return "Hello. Tell me your current stage—exploring eligibility, collecting documents, resolving gaps, drafting the offer document, or preparing a filing—and I’ll guide you step by step.";
    if(/who are you|what can you do/i.test(q)) return "I’m the IPO Navigator preparation assistant. I can explain the process, create checklists, interpret this demo workspace, recommend a tool, and guide issue resolution. I do not replace the merchant banker, legal counsel, auditor, exchange or SEBI.";
    if(intent==="eligibility") return `Eligibility depends on the chosen exchange and the rules applicable on the filing date. For NSE Emerge, the current official page includes incorporation in India, post-issue paid-up face-value capital not above ₹25 crore, operating-track-record and financial conditions, plus disqualification and offer conditions. Do not decide eligibility from one number.\n\nUse this sequence:\n${checklist(["Choose the intended SME exchange with the merchant banker","Check issuer, promoter and converted-entity track record","Test operating profit, positive net worth and FCFE evidence","Review post-issue capital and OFS structure","Check insolvency, winding-up and regulatory-action conditions","Obtain a written eligibility conclusion from the appointed merchant banker"])}\n\nOfficial current source: ${official.nseEligibility}`;
    if(intent==="documents") return `Build the data room by evidence category, not by random uploads:\n${checklist(["Constitutional: incorporation certificate, MoA, AoA and changes","Governance: board/shareholder approvals, committees and director records","Financial: restated statements, audit reports, schedules and certificates","Tax: income-tax, GST and reconciliation records","Promoters/directors: KYC, holdings, interests, directorships and litigation","Business: licenses, customers, suppliers, assets and material contracts","Issue: objects, quotations, deployment schedule, consents and due-diligence certificates"])}\n\nOpen Document Vault to mark owner, period, version, verification status and missing evidence for each item.`;
    if(intent==="drhp") return `A strong offer-document workflow is evidence first:\n${checklist(["Lock the verified source dataset","Create the section structure required for the chosen route","Draft factual statements only from cited evidence","Separate issuer facts from independent industry information","Run financial and cross-section consistency checks","Route each section to the responsible professional","Preserve comments, changes, approvals and final sign-offs"])}\n\nFor SME issues, the draft offer document is filed with the stock exchange; preparation must follow the prevailing SEBI ICDR framework and other applicable laws. Official process reference: ${official.nseProcess}`;
    if(intent==="timeline") return `There is no honest fixed timeline without readiness data. The biggest drivers are restated financials, unresolved litigation, governance changes, missing consents, issue-object evidence and response time from reviewers.\n\nFor this demo score (${state.score}/100), use the Timeline Estimator, then shorten the critical path by collecting evidence before drafting, reconciling figures once at source, assigning every gap an owner/SLA, and reviewing independent sections in parallel.`;
    if(intent==="cost") return "IPO cost is issuer- and issue-specific. Build a controlled budget covering merchant banking, legal, audit/restatement, registrar, exchange/listing, market making where applicable, advertising/printing, technology/data room, taxes and contingency. Ask each adviser for scope, dependencies, exclusions and milestone-based fees; do not rely on a generic percentage as a final estimate.";
    if(intent==="readiness") { const open=state.tasks.filter(x=>!x.done); return `Your demo readiness score is ${state.score}/100. The next best actions are:\n${checklist(open.slice(0,4).map(x=>x.title))}\n\nWhy these first: unresolved source evidence and governance approvals create downstream rework in compliance checks, DRHP drafting and professional sign-off. Open Readiness Assessment for the impact-ordered plan.`; }
    if(intent==="financial") return `Financial preparation normally requires restated, internally consistent information—not only uploaded audit PDFs. Check:\n${checklist(["Period coverage and accounting-policy consistency","Restatement adjustments and auditor support","Revenue, EBITDA, PAT, net worth, debt and cash-flow schedules","Working-capital and related-party disclosures","GST/tax/books reconciliation","Cross-links to risk factors, objects and management discussion"])}\nUse Trust & Verification to compare repeated figures across sources.`;
    if(intent==="variance") return `Do not simply overwrite a mismatch. Resolve it with an audit trail:\n${checklist(["Confirm units, period and entity scope","Locate both source pages","Classify timing, presentation, credit-note or error differences","Prepare a line-item reconciliation","Obtain the responsible professional’s confirmation","Update the authoritative source and re-run every dependent check"])}\nUse Variance Checker for the amount and percentage, then Resolution Centre for ownership and closure evidence.`;
    if(intent==="risk") return "A useful risk factor is issuer-specific and balanced. State the risk or dependency, the facts showing exposure, the possible operational/financial impact, any concentration or uncertainty, and the limits of mitigation. Cite supporting evidence and avoid generic warnings, promotional claims or a claim that mitigation eliminates the risk.";
    if(intent==="valuation") return "Peer multiples are an input, not an answer. Confirm comparable business mix, scale, growth, margins, capital structure, accounting policy, one-off items and period. Normalize the metrics, explain why each peer was included or excluded, show the range and avoid presenting a mechanically selected multiple as fair value.";
    if(intent==="dilution") { const nums=q.match(/\d+(?:\.\d+)?/g)?.map(Number); if(nums?.length>=2){let [existing,newShares]=nums,total=existing+newShares;return `Using existing shares ${existing} and new shares ${newShares}: indicative new-share dilution is ${((newShares/total)*100).toFixed(2)}%, while existing holders retain ${((existing/total)*100).toFixed(2)}% collectively. This ignores OFS, options, convertibles, reservations and rounding—use Cap Table review before relying on it.`} return "Open Dilution Calculator and enter existing shares plus new shares issued. Then separately model OFS, promoter/group holdings, employee reservations, convertibles, minimum contribution and applicable lock-ins with the merchant banker and counsel."; }
    if(intent==="objects") return `For each object of the issue capture: purpose, amount, basis of estimate, quotations/agreements, deployment period, funding already used, bridge financing, implementation responsibility and monitoring evidence. Reconcile the object schedule to issue expenses, working-capital assessment and total fresh-issue proceeds.`;
    if(intent==="review") return "Use one approval matrix: merchant banker owns due diligence and offer-document coordination; auditor owns financial reports/certificates; legal counsel owns legal due diligence and drafting support; company secretary owns corporate approvals and records; management confirms complete and truthful issuer information. Every approval should identify section, version, decision, conditions and timestamp.";
    if(intent==="filing") return `Before filing, run package preflight:\n${checklist(["Correct document version and section numbering","Financial figures consistent everywhere","All material statements source-linked","Consents, certificates and authorizations present","Comments and professional conditions closed","Package manifest and hashes generated","Observation-response owners and deadlines ready"])}\nOpen Filing Control Room to assemble the package and track exchange observations.`;
    if(intent==="security") return "This public prototype uses fictional data and browser-local state. Do not upload confidential issuer documents here. A production system needs authenticated role-based access, encryption, malware scanning, tenant isolation, secure secrets, consented integrations, retention/deletion controls, redaction, immutable audit events and independent security testing.";
    if(intent==="definition") { if(q.toLowerCase().includes("drhp")) return "DRHP means Draft Red Herring Prospectus. It is the draft offer document used for review before the final prospectus/RHP stage; for SME issues, the draft is filed with the relevant stock exchange under the applicable framework."; if(q.toLowerCase().includes("brlm")) return "BRLM means Book Running Lead Manager—a SEBI-registered merchant banker responsible for core issue-management and due-diligence functions in a book-built issue."; return "Tell me the exact IPO term you want defined—for example DRHP, RHP, BRLM, OFS, ASBA, market maker, materiality or objects of the issue."; }
    return `I understood the topic but need one detail to answer accurately. Are you asking about eligibility, documents, financial preparation, DRHP drafting, issue structure, professional review, filing, or an error you need to resolve? You are currently on ${routeNames[page]||"the workspace"}.`;
  }
  answerAI = function(question){
    const q=String(question||"").trim(); if(!q) return;
    const tokens=tokenize(q), intent=identify(q,tokens), response=respond(intent,q,tokens);
    memory.lastIntent=intent; memory.lastQuestion=q; memory.turns.push({q,intent}); if(memory.turns.length>8)memory.turns.shift();
    addAIMessage("user",q);
    setTimeout(()=>addAIMessage("bot",response),120);
  };
})();
