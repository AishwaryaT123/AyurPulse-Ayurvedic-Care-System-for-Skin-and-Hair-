from fastapi import APIRouter, Depends, HTTPException, Body
from typing import List, Dict
from apps.db.database import engine, Plan, select, User
from sqlmodel import Session
from apps.utils.auth import get_current_user, require_doctor

router = APIRouter(prefix="/api/v1/plan", tags=["Doctor Dashboard"])

@router.get("/unchecked-plans")
async def get_unchecked_plans(current_user: dict = Depends(require_doctor)):
    """
    Automatically fetches plans needing review, strictly filtering so doctors 
    only see patients matching their `specialization`.
    """
    specialization = current_user.get("specialization")
    if not specialization:
        raise HTTPException(status_code=400, detail="Doctor has no specialization assigned.")

    with Session(engine) as session:
        # Filter by type and unvetted status
        statement = select(Plan).where(
            Plan.is_doctor_vetted == False,
            Plan.type == specialization
        )
        results = session.exec(statement).all()
        return [r.model_dump() for r in results]

@router.patch("/{plan_id}/review")
async def review_plan(
    plan_id: int, 
    content: str = Body(..., embed=True),
    current_user: dict = Depends(require_doctor)
):
    """
    Saves the doctor's edits and sets `is_doctor_vetted` to `true`.
    """
    with Session(engine) as session:
        plan = session.get(Plan, plan_id)
        if not plan:
            raise HTTPException(status_code=404, detail="Plan not found")
        
        # Security: Ensure doctor specialization matches plan type
        if plan.type != current_user.get("specialization"):
            raise HTTPException(status_code=403, detail="You can only review plans within your specialization.")

        plan.content = content
        plan.is_doctor_vetted = True
        plan.vetted_by_doctor_id = current_user["id"]
        
        session.add(plan)
        session.commit()
        session.refresh(plan)
        return {"message": "Plan reviewed and vetted successfully", "plan": plan.model_dump()}

@router.get("/reviewed-plans")
async def get_reviewed_plans(current_user: dict = Depends(require_doctor)):
    """
    Fetches previously reviewed plans by this doctor.
    """
    with Session(engine) as session:
        statement = select(Plan).where(
            Plan.is_doctor_vetted == True,
            Plan.vetted_by_doctor_id == current_user["id"]
        )
        results = session.exec(statement).all()
        return [r.model_dump() for r in results]
