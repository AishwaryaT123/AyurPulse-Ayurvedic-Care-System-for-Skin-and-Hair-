from pydantic import BaseModel, Field
from typing import List, Optional, Dict

# --- Hair Plan Structured Models ---

class HairRoutineStep(BaseModel):
    steps: List[str] = Field(..., description="List of routine steps for bullet points")
    ingredients: List[str] = Field(default=[], description="List of ingredients used")
    procedure: List[str] = Field(default=[], description="Step-by-step instructions")
    tips: List[str] = Field(default=[], description="Additional tips for this routine")

class HairDietPlan(BaseModel):
    breakfast: str
    lunch: Optional[str] = None
    dinner: Optional[str] = None
    lunch_dinner: Optional[str] = None
    avoid: List[str]

class HairDayPlan(BaseModel):
    day: int
    title: str
    morning_routine: HairRoutineStep
    night_routine: HairRoutineStep
    diet: HairDietPlan
    wellness: List[str]

class HairGeneratedPlan(BaseModel):
    overview: str
    days: List[HairDayPlan]

# --- API Response Models ---

class HairPredictResponse(BaseModel):
    prediction_id: str
    condition: str
    confidence: float
    all_scores: Dict[str, float] = Field(..., description="Dictionary containing percentage scores for all 3 classes")
    severity_level: str = Field(..., description="E.g., High, Mild")
    plan_duration_days: int = Field(..., description="Number of days the plan should be followed")
    generated_plan: HairGeneratedPlan
    message: str

class ChatbotRequest(BaseModel):
    message: str = Field(..., description="The highly contextual question specifically regarding hair or ayurveda")
    prediction_id: Optional[str] = Field(None, description="Optional previous diagnosis ID for better context")

class ChatbotResponse(BaseModel):
    reply: str

class HairPlanGenerateRequest(BaseModel):
    prediction_id: str
    age: int
    gender: str
    scalp_type: str
