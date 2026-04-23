from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from apps.schemas.hair_schema import HairPredictResponse, HairPlanGenerateRequest
from apps.utils.auth import get_current_user
from app.auth.dependencies import get_current_user as get_main_user
from apps.controllers.hair_controller import (
    predict_hair_condition, 
    get_prediction_history, 
    get_plan_history,
    get_all_hair_plans_for_doctor,
    get_reviewed_hair_plans_for_doctor,
    review_hair_plan_by_doctor
)
from typing import Optional, List, Dict
from apps.db.database import Session, engine, Plan, Prediction, select
import json

router = APIRouter(prefix="/api/v1/hair", tags=["Hair Prediction"])

@router.post("/predict", response_model=HairPredictResponse)
async def predict_hair(
    file: UploadFile = File(...), 
    age: Optional[int] = Form(None),
    gender: Optional[str] = Form(None),
    scalp_type: Optional[str] = Form(None),
    current_user: dict = Depends(get_current_user)
):
    """
    Initial prediction step. Returns prediction_id and detected conditions.
    If age, gender, and scalp_type are provided, it also generates the plan.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File uploaded is not an image")
    
    result = await predict_hair_condition(file, age, gender, scalp_type, user_id=current_user["id"])
    return HairPredictResponse(**result)

@router.post("/generate", response_model=HairPredictResponse)
async def generate_hair_plan_endpoint(
    request: HairPlanGenerateRequest,
    current_user: dict = Depends(get_current_user)
):
    """
    Step 2: Generate plan for an existing prediction via JSON payload.
    """
    from apps.controllers.hair_controller import generate_plan_for_prediction
    result = await generate_plan_for_prediction(
        request.prediction_id, 
        request.age, 
        request.gender, 
        request.scalp_type, 
        user_id=current_user["id"]
    )
    return HairPredictResponse(**result)

@router.get("/predict/history")
async def predict_history(current_user: dict = Depends(get_current_user)):
    """
    Returns all past skin/hair scans for the logged-in user.
    """
    return get_prediction_history(user_id=current_user["id"])

@router.get("/plan/history")
async def plan_history(current_user: dict = Depends(get_current_user)):
    """
    Returns all generated plans for the logged-in user.
    """
    return get_plan_history(user_id=current_user["id"])

@router.get("/questions")
async def get_assessment_forms():
    """
    Returns the Dynamic Forms (Questions) UI for the Hair Profile
    """
    from apps.utils.hair_assessment import get_hair_questions
    return get_hair_questions()
 
# --- DOCTOR ROUTES ---
 
@router.get("/plan/unchecked")
async def fetch_unchecked_hair_plans(current_user: dict = Depends(get_main_user)):
    """Fetch all unchecked hair plans (Doctor only)."""
    if current_user.get("role") != "doctor":
        raise HTTPException(status_code=403, detail="Access denied. Doctors only.")
    return get_all_hair_plans_for_doctor(current_user.get("specialization"))
 
@router.get("/plan/reviewed")
async def fetch_reviewed_hair_plans(current_user: dict = Depends(get_main_user)):
    """Fetch all reviewed hair plans (Doctor only)."""
    if current_user.get("role") != "doctor":
        raise HTTPException(status_code=403, detail="Access denied. Doctors only.")
    return get_reviewed_hair_plans_for_doctor(current_user.get("specialization"))
 
@router.get("/plan/detail/{plan_id}")
async def get_hair_plan_detail(plan_id: str, current_user: dict = Depends(get_main_user)):
    """Fetch specific hair plan for review (Doctor only)."""
    if current_user.get("role") != "doctor":
        raise HTTPException(status_code=403, detail="Access denied. Doctors only.")
    
    from apps.controllers.hair_controller import get_hair_plan_by_id
    # Bypass user_id check by assuming doctor can see any hair plan if authorized
    # Using a modified version/wrapper if needed, but for now we'll implement a specific fetcher
    with Session(engine) as session:
        try:
            p_id = int(plan_id)
        except:
             raise HTTPException(status_code=400, detail="Invalid plan ID")
 
        statement = select(Plan, Prediction).join(Prediction, Plan.prediction_id == Prediction.id).where(Plan.id == p_id)
        result = session.exec(statement).first()
        if not result:
            raise HTTPException(status_code=404, detail="Hair plan not found")
        
        plan_obj, pred_obj = result
        plan_data = json.loads(plan_obj.content)
        
        return {
            "id": str(plan_obj.id),
            "plan_id": str(plan_obj.id),
            "prediction_id": str(pred_obj.id),
            "type": "hair",
            "title": f"7-Day {pred_obj.condition} Care Plan",
            "overview": plan_data.get("overview", ""),
            "dosha_focus": "Ayurvedic Hair Care",
            "is_doctor_vetted": plan_obj.is_doctor_vetted,
            "doctor_notes": plan_obj.doctor_notes,
            "doctor_name": plan_obj.doctor_name,
            "created_at": plan_obj.timestamp.isoformat(),
            "days": plan_data.get("days", []),
            "weekly_summary": plan_data.get("weekly_summary", {})
        }
 
@router.get("/plan/{plan_id}")
async def get_hair_plan(plan_id: int, current_user: dict = Depends(get_current_user)):
    """
    Returns a single hair plan by ID.
    """
    from apps.controllers.hair_controller import get_hair_plan_by_id
    plan = get_hair_plan_by_id(plan_id, user_id=current_user["id"])
    if not plan:
        raise HTTPException(status_code=404, detail="Hair plan not found")
    return plan

@router.patch("/plan/{plan_id}/review")
async def review_hair_plan(
    plan_id: str, 
    request: dict, 
    current_user: dict = Depends(get_main_user)
):
    """Submit doctor review for a hair plan."""
    if current_user.get("role") != "doctor":
        raise HTTPException(status_code=403, detail="Access denied. Doctors only.")
    
    try:
        return await review_hair_plan_by_doctor(plan_id, request, current_user.get("full_name", "Doctor"))
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
