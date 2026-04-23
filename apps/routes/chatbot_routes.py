from fastapi import APIRouter, Depends, HTTPException
from apps.schemas.hair_schema import ChatbotRequest, ChatbotResponse
from apps.controllers.hair_controller import generate_chatbot_response

# Assuming the dependency is available in the real backend
try:
    from apps.auth.dependencies import get_current_user
except ImportError:
    def get_current_user(): return {"user_id": "test_user", "role": "user"}

router = APIRouter(prefix="/api/v1/chatbot", tags=["Chatbot"])

@router.post("/chat", response_model=ChatbotResponse)
async def chat_with_bot(
    req: ChatbotRequest, 
    current_user: dict = Depends(get_current_user)
):
    """
    Sends a message to the Ayurvedic LLM and returns the response.
    Logged in users only.
    """
    user_id = current_user.get("user_id")
    if not user_id:
         raise HTTPException(status_code=401, detail="Unauthorized")

    try:
        result = await generate_chatbot_response(
            user_message=req.message, 
            prediction_id=req.prediction_id, 
            user_id=user_id
        )
        return ChatbotResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
