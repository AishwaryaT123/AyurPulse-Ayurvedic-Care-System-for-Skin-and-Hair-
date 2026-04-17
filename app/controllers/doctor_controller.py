from typing import List, Optional
from bson import ObjectId
from datetime import datetime
from app.db.mongodb import get_db

async def get_patient_records(specialization: Optional[str] = None):
    """
    Fetch all plans for doctor to view in Patient Records.
    Retrieves user information from the users collection and prediction from skin_predictions.
    """
    db = get_db()
    if db is None:
        return []

    # Filter plans by specialization if needed
    query = {}
    if specialization and specialization != "General Ayurveda":
        query["$or"] = [
            {"required_specialty": specialization},
            {"required_specialty": "General Ayurveda"},
            {"required_specialty": {"$exists": False}}
        ]

    cursor = db["user_plans"].find(query).sort("created_at", -1)
    
    records = []
    async for plan in cursor:
        user_id = plan.get("user_id")
        pred_id = plan.get("prediction_id")
        user = None
        prediction = None
        
        if user_id:
            try:
                user = await db["users"].find_one({"_id": ObjectId(user_id)})
            except Exception:
                pass
                
        if pred_id:
            try:
                prediction = await db["skin_predictions"].find_one({"_id": ObjectId(pred_id)})
            except Exception:
                pass
                
        # Parse detected conditions securely
        detected_conditions = []
        if prediction and "detected_conditions" in prediction:
            detected_conditions = prediction["detected_conditions"]
            
        # Build the required layout exactly as requested
        record = {
            "id": str(plan["_id"]),
            "full_name": user.get("full_name") if user else "Unknown Patient",
            "email": user.get("email") if user else "N/A",
            "doctor_name": plan.get("doctor_name") or "Unassigned",
            "detected_conditions": detected_conditions,  # Pass down the array exactly
            "generated_plan": plan.get("overview", ""),
            "plan_id": str(plan["_id"])
        }
        
        records.append(record)
        
    return records
