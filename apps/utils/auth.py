from fastapi import Header, HTTPException, Depends
from typing import Optional, Dict
from apps.db.database import get_session, User, select
from sqlmodel import Session

def get_current_user(
    user_id: Optional[int] = Header(None, alias="X-User-ID"),
    session: Session = Depends(get_session)
) -> Dict:
    """
    Mock authentication dependency. 
    In a real app, this would verify a JWT.
    """
    if user_id is None:
        # Default to a mock patient for testing
        return {"id": 1, "username": "test_patient", "role": "patient"}
    
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    
    return {
        "id": user.id,
        "username": user.username,
        "role": user.role,
        "specialization": user.specialization
    }

def require_role(role: str):
    def role_checker(current_user: Dict = Depends(get_current_user)):
        if current_user["role"] != role:
            raise HTTPException(status_code=403, detail=f"Operation restricted to {role}s")
        return current_user
    return role_checker

def require_doctor(current_user: Dict = Depends(get_current_user)):
    if current_user["role"] != "doctor":
        raise HTTPException(status_code=403, detail="Only doctors can access this endpoint")
    return current_user
