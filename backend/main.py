from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="IPO Mentor AI + Trust Engine API")

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ReadinessResponse(BaseModel):
    score: int
    level: str
    recommendations: list[str]

@app.get("/")
def read_root():
    return {"message": "Welcome to IPO Mentor AI API"}

@app.get("/api/readiness", response_model=ReadinessResponse)
def get_readiness_score():
    # Dummy logic to represent the Readiness Assessment module
    return ReadinessResponse(
        score=75,
        level="Preparation Phase",
        recommendations=[
            "Need to formalize board structure",
            "Ensure last 3 years of financials are audited",
            "Clear up pending minor legal disputes"
        ]
    )

@app.get("/api/health")
def health_check():
    return {"status": "ok"}
