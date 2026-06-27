import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

# For the AI Assistant
from langchain_core.prompts import PromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="IPO Mentor AI + Trust Engine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- READINESS ASSESSMENT MODELS ---
class AssessmentAnswers(BaseModel):
    years_of_operation: int
    audited_financials: bool
    revenue_trend: str # e.g., "growing", "flat", "declining"
    legal_disputes: bool
    board_structure_formalized: bool
    promoter_shareholding_pct: float

class ReadinessResponse(BaseModel):
    score: int
    level: str
    recommendations: List[str]

# --- AI ASSISTANT MODELS ---
class ChatRequest(BaseModel):
    message: str
    history: List[dict] = [] # Optional history for context

class ChatResponse(BaseModel):
    reply: str

@app.get("/")
def read_root():
    return {"message": "Welcome to IPO Mentor AI API"}

# --- MODULE 2: Readiness Assessment Endpoint ---
@app.post("/api/assess", response_model=ReadinessResponse)
def evaluate_readiness(answers: AssessmentAnswers):
    score = 0
    recommendations = []
    
    if answers.years_of_operation >= 3:
        score += 20
    else:
        recommendations.append("SMEs typically need a 3-year track record for an IPO. Consider delaying or exploring alternate fundraising.")
        
    if answers.audited_financials:
        score += 25
    else:
        recommendations.append("Audited financial statements for the last 3 years are mandatory. Hire a statutory auditor immediately.")
        
    if answers.revenue_trend.lower() == "growing":
        score += 20
    else:
        recommendations.append("Investors prefer growing revenues. Prepare a strong Management Discussion & Analysis (MD&A) explaining the trend.")
        
    if not answers.legal_disputes:
        score += 15
    else:
        recommendations.append("Ensure all legal disputes are transparently documented in the 'Outstanding Litigations' section of the draft prospectus.")
        
    if answers.board_structure_formalized:
        score += 10
    else:
        recommendations.append("You must appoint Independent Directors to comply with corporate governance norms.")
        
    if answers.promoter_shareholding_pct > 20:
        score += 10
    else:
        recommendations.append("Promoters typically need to hold at least 20% post-issue capital.")

    # Determine Readiness Level
    if score <= 30:
        level = "Not Ready"
    elif score <= 60:
        level = "Early Stage"
    elif score <= 80:
        level = "Preparation Phase"
    else:
        level = "IPO Ready"

    return ReadinessResponse(score=score, level=level, recommendations=recommendations)

@app.post("/api/chat", response_model=ChatResponse)
def chat_with_assistant(req: ChatRequest):
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        # Connect to free, no-key AI text generation endpoint (Pollinations.ai)
        try:
            system_prompt = "You are an expert IPO Mentor AI for SMEs. Your goal is to gather information about a company and help draft formal regulatory disclosures for their SME IPO offer document (e.g. SEBI guidelines, Risk Factors). Maintain a professional, encouraging, and highly knowledgeable tone."
            messages = [{"role": "system", "content": system_prompt}]
            
            for msg in req.history:
                role = msg.get("role", "user")
                # Normalize assistant/system roles
                if role not in ["user", "assistant", "system"]:
                    role = "user"
                messages.append({"role": role, "content": msg.get("content", "")})
                
            messages.append({"role": "user", "content": req.message})
            
            response = httpx.post(
                "https://text.pollinations.ai/",
                json={"messages": messages, "model": "openai"},
                timeout=90.0
            )
            
            if response.status_code == 200:
                import json
                reply_text = response.text
                try:
                    data = json.loads(reply_text)
                    if isinstance(data, dict):
                        if "content" in data:
                            reply_text = data["content"]
                        elif "reply" in data:
                            reply_text = data["reply"]
                        elif "choices" in data and len(data["choices"]) > 0:
                            choice = data["choices"][0]
                            if "message" in choice and "content" in choice["message"]:
                                reply_text = choice["message"]["content"]
                except Exception:
                    pass
                return ChatResponse(reply=reply_text)
            else:
                raise Exception(f"Pollinations API returned status code {response.status_code}")
                
        except Exception as e:
            print(f"Free API error: {e}")
            return ChatResponse(
                reply=f"[Free API Offline]: I received your message: '{req.message}'. Please configure a GOOGLE_API_KEY in backend/.env for the enterprise Gemini fallback."
            )
    
    try:
        chat = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0.7)
        
        messages = [
            SystemMessage(content="You are an expert IPO Mentor AI for SMEs. Your goal is to gather information about a company and help draft formal regulatory disclosures for their SME IPO offer document. Maintain a professional, encouraging, and highly knowledgeable tone.")
        ]
        
        # Add history if any (simplified)
        for msg in req.history:
            if msg.get("role") == "user":
                messages.append(HumanMessage(content=msg.get("content")))
            elif msg.get("role") == "assistant":
                messages.append(SystemMessage(content=msg.get("content")))
                
        messages.append(HumanMessage(content=req.message))
        
        response = chat.invoke(messages)
        return ChatResponse(reply=response.content)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
