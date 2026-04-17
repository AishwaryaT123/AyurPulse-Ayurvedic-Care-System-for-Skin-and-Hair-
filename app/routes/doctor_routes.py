from fastapi import APIRouter, HTTPException, Depends, status
from typing import List

from app.controllers.doctor_controller import get_patient_records
from app.auth.dependencies import get_current_user

router = APIRouter(
    prefix="/api/v1/doctor",
    tags=["Doctor Actions"]
)

@router.get(
    "/patient-records",
    summary="[Doctor Only] Get patient records",
    description="Fetch patient records carefully aggregating users and prediction data."
)
async def fetch_patient_records(
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != "doctor":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. Doctors only."
        )
    return await get_patient_records(current_user.get("specialization"))
