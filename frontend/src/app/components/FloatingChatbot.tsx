"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

interface Message {
  role: "user" | "assistant";
  content: string;
  options?: Array<{
    num: number;
    text: string;
    targetField: string;
  }>;
}

export default function FloatingChatbot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your IPO Mentor AI Co-Pilot. I float across all pages to assist you. Ask me anything, or let me help you fill out forms!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Dynamic context message based on route
  useEffect(() => {
    let welcomeMsg = "";
    if (pathname === "/") {
      welcomeMsg = "Welcome! You can explore the 12-stage Indian IPO Process Orchestrator on this page. I can explain stages like due diligence, DRHP prep, and pricing, or direct you to our assessment tools!";
    } else if (pathname === "/assessment") {
      welcomeMsg = "You are on the IPO Readiness Assessment page. Ask me to suggest mock numbers for operation years, shareholdings, or click below to autofill this form for testing!";
    } else if (pathname === "/assistant") {
      welcomeMsg = "You are in the main Compliance Workspace. I can assist with document vault auditing, forensic checks, or drafting DRHP segments.";
    }

    if (welcomeMsg) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `ℹ️ [Context: ${pathname.replace("/", "") || "Home"} Page]\n\n${welcomeMsg}`,
        },
      ]);
    }
  }, [pathname]);

  const handleSend = async (customPrompt?: string) => {
    const promptText = customPrompt || input;
    if (!promptText.trim()) return;

    if (!customPrompt) setInput("");
    setMessages((prev) => [...prev, { role: "user", content: promptText }]);
    setLoading(true);

    try {
      const normalized = promptText.toLowerCase();
      let reply = "";
      let options: Array<{ num: number; text: string; targetField: string }> = [];

      // Route-aware smart responses
      if (pathname === "/assessment") {
        if (normalized.includes("autofill") || normalized.includes("test")) {
          // Dispatch event to autofill readiness assessment
          const event = new CustomEvent("assessment-autofill", {
            detail: {
              years_of_operation: 5,
              audited_financials: true,
              revenue_trend: "growing",
              legal_disputes: false,
              board_structure_formalized: true,
              promoter_shareholding_pct: 85,
            },
          });
          window.dispatchEvent(event);
          reply = "✅ Autofilled the Readiness Assessment form with standard IPO-ready profile metrics!";
        } else if (normalized.includes("years") || normalized.includes("operation")) {
          reply = "Here are 3 options for years of operation you can test with:";
          options = [
            { num: 1, text: "5", targetField: "years_of_operation" },
            { num: 2, text: "3", targetField: "years_of_operation" },
            { num: 3, text: "1", targetField: "years_of_operation" },
          ];
        } else {
          reply = "I can see the assessment form. You can ask me to autofill the form or suggest options for promoter shareholdings.";
        }

      } else {
        // Fallback for home or other pages
        try {
          const res = await fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              messages: [
                { role: "system", content: "You are a floating AI Copilot on the SME IPO Trust Platform. Keep replies under 75 words. Use numbered Option 1, Option 2, Option 3 format for suggestions." },
                { role: "user", content: promptText }
              ],
              model: "openai"
            })
          });
          if (res.ok) {
            reply = await res.text();
          } else {
            throw new Error();
          }
        } catch (e) {
          reply = `I am listening from the **${pathname.replace("/", "") || "Home"}** page. Ask me to guide you to the assessment page or explain our features!`;
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: reply,
          options: options.length > 0 ? options : undefined,
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyOption = (field: string, text: string) => {
    // Dispatch general option selection event
    const eventName = pathname === "/assessment" ? "assessment-autofill" : "chatbot-autofill";
    const event = new CustomEvent(eventName, {
      detail: { [field]: text },
    });
    window.dispatchEvent(event);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: `Applied option text to **${field.replace(/_/g, " ")}**!`,
      },
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.6)] hover:scale-105 transition-all duration-300 border border-white/20"
        title="AI Co-Pilot"
      >
        {isOpen ? (
          <span className="text-xl font-bold">✕</span>
        ) : (
          <span className="text-2xl">🤖</span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[500px] glass-panel rounded-3xl flex flex-col overflow-hidden shadow-2xl border border-white/10 animate-fade-in-up">
          {/* Header */}
          <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <h4 className="font-bold text-sm text-white">IPO Mentor Co-Pilot</h4>
                <p className="text-[9px] text-gray-400 font-mono">Viewing: {pathname}</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white text-xs font-semibold"
            >
              Minimize
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[10px] font-bold mr-2 mt-1 shrink-0">
                    I
                  </div>
                )}
                <div className="space-y-2 max-w-[85%]">
                  <div
                    className={`rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-lg ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-br-sm"
                        : "bg-[#111] text-gray-200 border border-white/5 rounded-bl-sm"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>

                  {msg.options && (
                    <div className="space-y-1.5 mt-2">
                      <p className="text-[9px] text-gray-500 font-mono uppercase tracking-wider">Apply Options:</p>
                      <div className="grid grid-cols-1 gap-1">
                        {msg.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => applyOption(opt.targetField, opt.text)}
                            className="text-left bg-white/5 hover:bg-blue-500/20 text-gray-300 hover:text-white px-2.5 py-1.5 rounded-lg text-[11px] border border-white/5 transition-all flex items-center space-x-2"
                          >
                            <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center font-bold text-[9px] shrink-0 text-blue-400">
                              {opt.num}
                            </span>
                            <span className="truncate">{opt.text}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[10px] font-bold mr-2 shrink-0">I</div>
                <div className="bg-[#111] border border-white/5 rounded-2xl rounded-bl-sm px-3 py-2 flex items-center space-x-1">
                  <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1 h-1 bg-purple-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="p-2 border-t border-white/5 bg-black/40 flex flex-wrap gap-1.5 shrink-0">
            {pathname === "/assessment" && (
              <button
                onClick={() => handleSend("Autofill assessment form")}
                className="bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full text-[10px] transition-all"
              >
                ⚡ Autofill Assessment
              </button>
            )}

            {pathname !== "/assessment" && pathname !== "/submission" && (
              <span className="text-[9px] text-gray-500 italic px-2 py-1">Ask questions or navigate to form pages for form helpers.</span>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-black border-t border-white/5 shrink-0 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Ask for suggestions or ask a question..."
              className="flex-1 bg-white/5 border border-white/5 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-500 text-white rounded-lg p-1.5 disabled:opacity-30"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9-2-9-18-9 18 9 2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
