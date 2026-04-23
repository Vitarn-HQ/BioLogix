from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="BioLogix API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DrugInteraction(BaseModel):
    id: int
    drug1: str
    drug2: str
    severity: str
    description: str
    confidence: float
    mechanism: str

class Drug(BaseModel):
    id: int
    name: str
    category: str
    interactions: int
    last_updated: str

class SimulationResult(BaseModel):
    drug_combination: List[str]
    safety_score: float
    interactions: List[DrugInteraction]
    recommendations: List[str]
    timestamp: str

@app.get("/")
async def root():
    return {"message": "BioLogix API - Drug Interaction Simulation", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/interactions", response_model=List[DrugInteraction])
async def get_interactions():
    interactions = [
        {"id": 1, "drug1": "Aspirin", "drug2": "Warfarin", "severity": "high", "description": "Increased bleeding risk", "confidence": 95, "mechanism": "Platelet inhibition"},
        {"id": 2, "drug1": "Lisinopril", "drug2": "Potassium", "severity": "medium", "description": "Hyperkalemia risk", "confidence": 88, "mechanism": "Renal retention"},
        {"id": 3, "drug1": "Metformin", "drug2": "Contrast Dye", "severity": "high", "description": "Lactic acidosis risk", "confidence": 92, "mechanism": "Renal impairment"},
        {"id": 4, "drug1": "SSRI", "drug2": "MAOI", "severity": "critical", "description": "Serotonin syndrome", "confidence": 99, "mechanism": "Serotonin accumulation"},
    ]
    return interactions

@app.post("/api/simulate", response_model=SimulationResult)
async def simulate_interaction(request: dict):
    drugs = request.get("drugs", [])
    return SimulationResult(
        drug_combination=drugs,
        safety_score=random.uniform(50, 95),
        interactions=await get_interactions(),
        recommendations=["Monitor liver function", "Adjust dosage", "Consider alternative"],
        timestamp=datetime.now().isoformat()
    )

@app.get("/api/drugs", response_model=List[Drug])
async def get_drugs():
    drugs = []
    categories = ["Antibiotic", "Antidepressant", "Antihypertensive", "Analgesic"]
    for i in range(20):
        drugs.append(Drug(
            id=i,
            name=f"Drug_{i}",
            category=random.choice(categories),
            interactions=random.randint(0, 50),
            last_updated=datetime.now().isoformat()
        ))
    return drugs

@app.get("/api/analytics")
async def get_analytics():
    return {
        "total_drugs": 12458,
        "total_interactions": 45892,
        "critical_interactions": 1234,
        "safety_score": 78,
        "accuracy": 99.8
    }

@app.get("/api/drugs/{drug_id}/interactions")
async def get_drug_interactions(drug_id: int):
    return {
        "drug_id": drug_id,
        "interactions": await get_interactions(),
        "total_count": random.randint(5, 30)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
