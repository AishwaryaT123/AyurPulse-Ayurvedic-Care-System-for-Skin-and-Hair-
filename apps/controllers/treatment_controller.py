import uuid
import random
from datetime import datetime, timedelta
from fastapi import UploadFile, HTTPException

try:
    from apps.db.mongodb import get_db
except ImportError:
    def get_db(): return None

# Mock In-Memory DB for standalone testing
DB_MOCK = {
    "plans": {},
    "logs": []
}

async def generate_initial_plan(user_id: str, condition: str, severity: float):
    """Generates a base plan object when user starts treatment"""
    duration = 15 if severity > 70 else 7
    plan_id = str(uuid.uuid4())
    
    plan = {
        "plan_id": plan_id,
        "user_id": user_id,
        "start_date": datetime.utcnow(),
        "end_date": datetime.utcnow() + timedelta(days=duration),
        "routines": [
            {"id": "r1", "time_of_day": "Morning", "action_required": "Apply specific oil", "is_completed": False},
            {"id": "r2", "time_of_day": "Night", "action_required": "Wash scalp with herbal mix", "is_completed": False}
        ],
        "compliance_rate": 0.0
    }
    DB_MOCK["plans"][plan_id] = plan
    return plan

async def calculate_compliance(plan_id: str):
    """Recalculates compliance when a log is checked"""
    plan = DB_MOCK["plans"].get(plan_id)
    if not plan: return 0.0
    
    total = len(plan["routines"])
    completed = sum(1 for r in plan["routines"] if r["is_completed"])
    
    rate = (completed / total) * 100 if total > 0 else 0
    plan["compliance_rate"] = rate
    return rate

async def mark_log_complete(user_id: str, plan_id: str, routine_id: str):
    plan = DB_MOCK["plans"].get(plan_id)
    if not plan or plan["user_id"] != user_id:
        raise HTTPException(status_code=404, detail="Plan not found or unauthorized")
    
    found = False
    for r in plan["routines"]:
        if r["id"] == routine_id:
            r["is_completed"] = True
            r["completed_at"] = datetime.utcnow()
            found = True
            break
            
    if not found:
        raise HTTPException(status_code=404, detail="Routine ID not found")
        
    new_rate = await calculate_compliance(plan_id)
    
    DB_MOCK["logs"].append({
        "user_id": user_id,
        "plan_id": plan_id,
        "routine_id": routine_id,
        "timestamp": datetime.utcnow()
    })
    
    return {"message": "Routine marked complete", "new_compliance_rate": round(new_rate, 2)}

async def analyze_scalp_recovery(initial_image: UploadFile, post_image: UploadFile):
    """
    Mock Computer Vision / SSIM block. 
    Accepts 2 images, runs image logic to see structural differences, 
    and returns a calculated 0-100% recovery score.
    """
    # Simulate processing delay
    # In reality, you'd extract features from both using MobileNet/OpenCV
    # similarity_index = cv2.matchTemplate(...) or Deep Learning embedding comparison
    
    initial_content = await initial_image.read()
    post_content = await post_image.read()
    
    # Generic pseudo-random logic mapping bytes length diff to pseudo-score
    diff = abs(len(initial_content) - len(post_content))
    simulated_score = min(max(70.0 - (diff % 30), 10.0), 99.0) # Ensures a score between 10-99
    
    if simulated_score > 80:
        text = "Excellent recovery detected in follicle density and scalp clarity."
    elif simulated_score > 50:
        text = "Moderate improvement. Inflammation reduced but density remains unchanged."
    else:
        text = "Minimal improvement detected. Routine adjustments required."
        
    return {
        "recovery_score": round(simulated_score, 2),
        "analysis_text": text
    }

async def process_plan_renewal(user_id: str, last_plan_id: str, score: float):
    # Archive old plan
    old_plan = DB_MOCK["plans"].pop(last_plan_id, None)
    
    if score >= 85:
        return {"action": "Maintenance Mode", "message": "You have highly recovered. Transitioning to a generic 7-day healthy routine."}
    else:
        return {"action": "Intensive Mode", "message": "Recovery is partial. We are extending your intense 15-day care plan."}
