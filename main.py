from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random

app = FastAPI()

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data model
class CampaignRequest(BaseModel):
    product: str

class LeadRequest(BaseModel):
    budget: float
    engagement: float

# Temporary storage
saved_campaigns = []

@app.post("/generate-campaign")
def generate_campaign(data: CampaignRequest):
    campaign = f"""
    🚀 Campaign Strategy for {data.product}
    - Social Media Ads
    - Influencer Marketing
    - Email Funnel
    - Limited Time Offers
    """
    return {"campaign": campaign}

@app.post("/predict-lead")
def predict_lead(data: LeadRequest):
    score = (data.budget * 0.3) + (data.engagement * 0.7)

    if score > 70:
        status = "High Potential"
    elif score > 40:
        status = "Medium Potential"
    else:
        status = "Low Potential"

    return {"score": round(score,2), "status": status}

@app.post("/save-campaign")
def save_campaign(data: CampaignRequest):
    saved_campaigns.append(data.product)
    return {"message": "Saved successfully"}

@app.get("/get-campaigns")
def get_campaigns():
    return {"campaigns": saved_campaigns}