from pydantic import BaseModel, HttpUrl, Field
from typing import List, Optional
from datetime import datetime

class RoutineItem(BaseModel):
    id: str = Field(..., description="Unique ID for this routine action")
    time_of_day: str = Field(..., description="Morning, Afternoon, Dinner, Night")
    action_required: str = Field(..., description="Medication, wash, oiling, etc.")
    is_completed: bool = False
    completed_at: Optional[datetime] = None

class ActivePlan(BaseModel):
    plan_id: str
    user_id: str
    start_date: datetime
    end_date: datetime
    routines: List[RoutineItem]
    compliance_rate: float = 0.0

class DailyLogCreate(BaseModel):
    user_id: str
    plan_id: str
    routine_id: str

class ImageCompareResponse(BaseModel):
    recovery_score: float = Field(..., description="0 to 100 percent Recovery")
    analysis_text: str

class PlanRenewalRequest(BaseModel):
    user_id: str
    last_plan_id: str
    recovery_score: float
