from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from apps.schemas.treatment_schema import DailyLogCreate, ImageCompareResponse, PlanRenewalRequest
from apps.controllers.treatment_controller import mark_log_complete, analyze_scalp_recovery, process_plan_renewal

# Assuming the dependency is available in the real backend
try:
    from apps.auth.dependencies import get_current_user
except ImportError:
    # Dummy dependency for standalone testing
    def get_current_user(): return {"user_id": "test_user", "role": "user"}

router = APIRouter(prefix="/api/v1/treatment", tags=["Treatment Tracking"])

@router.post("/check-in")
async def check_in_routine(
    req: DailyLogCreate,
    current_user: dict = Depends(get_current_user)
):
    """
    Marks a specific routine block as Complete for the active plan.
    """
    uid = current_user.get("user_id", req.user_id)
    return await mark_log_complete(uid, req.plan_id, req.routine_id)

@router.post("/compare-images", response_model=ImageCompareResponse)
async def compare_images(
    initial_image: UploadFile = File(...),
    post_image: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    """
    Uploads 2 Scalp Photos (Before and After plan). 
    Runs mock computer vision structural analysis generating a Recovery Score.
    """
    if not initial_image.content_type.startswith("image/") or not post_image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Ensure both files are images.")
        
    return await analyze_scalp_recovery(initial_image, post_image)

@router.post("/renew")
async def renew_plan(
    req: PlanRenewalRequest,
    current_user: dict = Depends(get_current_user)
):
    """
    Decides the next phase of the user's plan based on the AI Recovery Score.
    """
    uid = current_user.get("user_id", req.user_id)
    return await process_plan_renewal(uid, req.last_plan_id, req.recovery_score)
