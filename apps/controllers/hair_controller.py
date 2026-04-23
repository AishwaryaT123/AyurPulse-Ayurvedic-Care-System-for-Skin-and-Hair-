import os
import io
import uuid
import pandas as pd
import numpy as np
import tensorflow as tf
from PIL import Image
from fastapi import UploadFile, HTTPException
from groq import Groq
from dotenv import load_dotenv
from typing import Optional, List, Dict

import json
from apps.db.database import engine, Prediction, Plan, User
from sqlmodel import Session, select

# Load Environment Variables
load_dotenv()

CLASS_NAMES = ['Dandruff', 'Hair_loss', 'Healthy'] 
MODEL_PATH = 'models/ayurpulse_hair_model_v1_mobilenetv2 (1).h5'
DATASET_PATH = 'ayurvedic_hair_dataset.csv'

# Load Services
api_key = os.environ.get("GROQ_API_KEY")
groq_client = Groq(api_key=api_key) if api_key else None

def load_model():
    base_model = tf.keras.applications.MobileNetV2(
        input_shape=(224, 224, 3), include_top=False, weights='imagenet'
    )
    base_model.trainable = False
    inputs = tf.keras.Input(shape=(224, 224, 3))
    x = base_model(inputs, training=False)
    x = tf.keras.layers.GlobalAveragePooling2D()(x)
    outputs = tf.keras.layers.Dense(3, activation='softmax')(x)
    model = tf.keras.Model(inputs, outputs)
    try:
        model.load_weights(MODEL_PATH)
        return model
    except Exception as e:
        print(f"Warning: Could not load model from {MODEL_PATH}. Error: {e}")
        return None

hair_model = load_model()

try:
    df_ayurveda = pd.read_csv(DATASET_PATH)
except:
    df_ayurveda = pd.DataFrame()

def prepare_image(img_bytes):
    image = Image.open(io.BytesIO(img_bytes)).convert('RGB').resize((224, 224))
    img_array = tf.keras.preprocessing.image.img_to_array(image)
    return tf.expand_dims(img_array, 0)

def get_dataset_context(condition: str):
    if df_ayurveda.empty:
        return "No dataset available."
    
    # Map ML model classes to CSV condition names
    condition_mapping = {
        "Hair_loss": "Hair Fall",
        "Dandruff": "Dandruff"
    }
    
    csv_condition = condition_mapping.get(condition, condition)
    
    cols = df_ayurveda.columns
    cond_col = next((c for c in cols if 'condition' in c.lower()), None)
    remedy_col = next((c for c in cols if 'remedy' in c.lower()), None)
    ing_col = next((c for c in cols if 'ingredient' in c.lower()), None)
    diet_col = next((c for c in cols if 'diet' in c.lower()), None)

    if cond_col is None:
        return "Condition column not found."

    filtered = df_ayurveda[df_ayurveda[cond_col].str.lower() == csv_condition.lower()]
    if filtered.empty:
        # If it's healthy, just return a generic maintenance context
        if condition.lower() == "healthy":
            return "Recommendation: Maintain regular hygiene, wash hair 2-3 times a week with mild herbal shampoo, and eat a balanced diet."
        return "No matching dataset entries found."

    context = ""
    for _, row in filtered.head(3).iterrows():
        context += f"""
        Condition: {row.get(cond_col, '')}
        Remedy: {row.get(remedy_col, '')}
        Ingredients: {row.get(ing_col, '')}
        Diet: {row.get(diet_col, '')}
        ---
        """
    return context

import json

def load_json_plan_context(condition: str, scalp_type: str):
    try:
        with open("app/data/hair_plans.json", 'r') as f:
            plans_db = json.load(f)
    except:
        return "No strictly formatted JSON plan available."
    
    condition_map = {
        "hair_loss": "hairfall",
        "dandruff": "dandruff",
        "healthy": "healthy"
    }
    c_key = condition_map.get(condition.lower(), "healthy")
    
    s_key = "vata_dominant"
    if "vata" in scalp_type.lower(): s_key = "vata_dominant"
    elif "pitta" in scalp_type.lower(): s_key = "pitta_dominant"
    elif "kapha" in scalp_type.lower(): s_key = "kapha_dominant"
    
    try:
        plan_data = plans_db["plans"][c_key][s_key]
        return json.dumps(plan_data, indent=2)
    except Exception as e:
        return "JSON extraction failed for condition and dosha."

async def generate_smart_plan(condition: str, severity: float, age: int, gender: str, scalp_type: str, duration: int):
    if not groq_client:
        return None
    
    dataset_context = get_dataset_context(condition)
    json_context = load_json_plan_context(condition, scalp_type)
    
    prompt = f"""
    You are an expert Ayurvedic Doctor. Generate a highly personalized 7-day hair treatment plan in JSON format.
    
    Patient Profile:
    - Age: {age}
    - Gender: {gender}
    - Scalp Type: {scalp_type}
    - Primary Condition: {condition} ({severity:.1f}% AI confidence)
    - Treatment Duration: {duration} days
    
    CRITICAL INSTRUCTIONS:
    1. PERSONALIZATION: Do NOT use a generic template. The plan for a 20-year-old with oily scalp must be significantly different from a 60-year-old with dry scalp.
    2. REFERENCE CONTEXT: Use {dataset_context} and {json_context} as knowledge base, but adapt the procedures to the specific patient profile.
    3. SCHEMA ALIGNMENT: 
       - Separate "lunch" and "dinner" in the diet section.
       - Ensure "title" is descriptive (e.g., "Scalp Hydration & Cooling").
    
    RESPONSE MUST BE ONLY A VALID JSON OBJECT:
    {{
      "overview": "A brief comforting explanation of the root cause and personalized treatment goal.",
      "days": [
        {{
          "day": 1,
          "title": "...",
          "morning_routine": {{
            "steps": ["..."],
            "ingredients": ["..."],
            "procedure": ["..."],
            "tips": ["..."]
          }},
          "night_routine": {{
            "steps": ["..."],
            "ingredients": ["..."],
            "procedure": ["..."],
            "tips": ["..."]
          }},
          "diet": {{
            "breakfast": "...",
            "lunch": "...",
            "dinner": "...",
            "avoid": ["..."]
          }},
          "wellness": ["..."]
        }}
      ]
    }}
    

    IMPORTANT: 
    - Ensure all lists (steps, ingredients, procedure, tips, avoid, wellness) are populated.
    - NO Markdown formatting outside the JSON code.
    - Generate EXACTLY 7 days.
    """

    try:
        response = groq_client.chat.completions.create(
            messages=[{"role": "user", "content": prompt}],
            model="llama-3.3-70b-versatile",
            temperature=0.5,
            response_format={"type": "json_object"}
        )
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        print(f"Error generating plan: {e}")
        return None

async def predict_hair_condition(file: UploadFile, age: Optional[int], gender: Optional[str], scalp_type: Optional[str], user_id: int):
    """
    ML Inference Logic natively brought into the FastAPI controller.
    """
    if not hair_model:
        raise HTTPException(status_code=500, detail="Model weights not found. Check MODEL_PATH.")

    # Parse and run image model
    content = await file.read()
    processed_image = prepare_image(content)
    
    predictions = hair_model.predict(processed_image)
    scores = predictions[0]
    
    # Store all scores in dictionary mapped to their classes
    all_scores = {CLASS_NAMES[i]: float(scores[i] * 100) for i in range(len(scores))}
    
    best_index = np.argmax(scores)
    top_condition = CLASS_NAMES[best_index]
    confidence_score = all_scores[top_condition]

    # Calculate severity and duration dynamically based on the score
    severity_level = "High" if confidence_score > 70.0 else "Mild"
    plan_duration_days = 15 if severity_level == "High" else 7
    
    if top_condition == "Healthy":
        severity_level = "None"
        plan_duration_days = 7

    generated_plan = None
    prediction_id = None

    # Persistent Storage using SQLModel
    with Session(engine) as session:
        # Save Prediction (Scan)
        new_prediction = Prediction(
            user_id=user_id,
            condition=top_condition,
            confidence=confidence_score,
            all_scores_json=json.dumps(all_scores),
            type="hair"
        )
        session.add(new_prediction)
        session.commit()
        session.refresh(new_prediction)
        prediction_id = str(new_prediction.id)

        # Only generate plan if all profile fields are provided
        if age and gender and scalp_type:
            generated_plan = await generate_smart_plan(
                condition=top_condition, 
                severity=confidence_score, 
                age=age, 
                gender=gender, 
                scalp_type=scalp_type, 
                duration=plan_duration_days
            )
            if generated_plan:
                new_plan = Plan(
                    prediction_id=new_prediction.id,
                    user_id=user_id,
                    content=json.dumps(generated_plan),
                    type="hair"
                )
                session.add(new_plan)
                session.commit()

    return {
        "prediction_id": prediction_id,
        "condition": top_condition,
        "confidence": confidence_score,
        "all_scores": all_scores,
        "severity_level": severity_level,
        "plan_duration_days": plan_duration_days,
        "generated_plan": generated_plan if generated_plan else {"overview": "Plan not yet generated.", "days": []},
        "message": "Successfully analyzed the scan."
    }

async def generate_plan_for_prediction(prediction_id: str, age: int, gender: str, scalp_type: str, user_id: int):
    """
    Generates an Ayurvedic plan for an existing hair prediction.
    """
    with Session(engine) as session:
        # Get the prediction
        pred_id_int = int(prediction_id)
        statement = select(Prediction).where(Prediction.id == pred_id_int, Prediction.user_id == user_id)
        prediction = session.exec(statement).first()
        
        if not prediction:
            raise HTTPException(status_code=404, detail="Prediction not found")

        # Calculate severity and duration
        confidence_score = prediction.confidence
        top_condition = prediction.condition
        severity_level = "High" if confidence_score > 70.0 else "Mild"
        plan_duration_days = 15 if severity_level == "High" else 7
        if top_condition == "Healthy":
            severity_level = "None"
            plan_duration_days = 7

        # Generate the plan
        generated_plan = await generate_smart_plan(
            condition=top_condition,
            severity=confidence_score,
            age=age,
            gender=gender,
            scalp_type=scalp_type,
            duration=plan_duration_days
        )

        if not generated_plan:
            raise HTTPException(status_code=500, detail="Failed to generate structured plan.")

        # Save and return
        new_plan = Plan(
            prediction_id=prediction.id,
            user_id=user_id,
            content=json.dumps(generated_plan),
            type="hair"
        )
        session.add(new_plan)
        session.commit()

        # Update all_scores back from json
        all_scores = json.loads(prediction.all_scores_json)

        return {
            "prediction_id": str(prediction.id),
            "condition": top_condition,
            "confidence": confidence_score,
            "all_scores": all_scores,
            "severity_level": severity_level,
            "plan_duration_days": plan_duration_days,
            "generated_plan": generated_plan,
            "message": "Plan generated successfully."
        }

async def generate_chatbot_response(user_message: str, prediction_id: str = None, user_id: int = None):
    if not groq_client:
        raise HTTPException(status_code=500, detail="Groq API key not configured")

    system_prompt = (
        "You are an elite Ayurvedic Trichology Expert assisting users with hair health. "
        "Strictly answer questions related to Ayurveda, skin, or hair problems. "
        "Keep your answers concise and friendly, formatting beautifully with Markdown."
    )

    context_str = ""
    if user_id:
        with Session(engine) as session:
            statement = select(Plan).where(Plan.user_id == user_id, Plan.type == "hair").order_by(Plan.timestamp.desc())
            last_plan = session.exec(statement).first()
            if last_plan:
                # We can't easily get the condition from the plan without looking at the prediction, 
                # but we can infer or store it. For now, let's just use a generic context.
                context_str = f"Context: This user has a history of receiving Ayurvedic plans."

    final_prompt = f"{context_str}\nUser Question: {user_message}"

    try:
        response = groq_client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": final_prompt}
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.5,
        )
        return {"reply": response.choices[0].message.content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

def get_prediction_history(user_id: int):
    with Session(engine) as session:
        statement = select(Prediction).where(Prediction.user_id == user_id).order_by(Prediction.timestamp.desc())
        results = session.exec(statement).all()
        return [r.model_dump() for r in results]

def get_plan_history(user_id: int):
    with Session(engine) as session:
        statement = select(Plan).where(Plan.user_id == user_id).order_by(Plan.timestamp.desc())
        results = session.exec(statement).all()
        return [r.model_dump() for r in results]

def get_hair_plan_by_id(plan_id: int, user_id: int):
    with Session(engine) as session:
        # Join Plan with Prediction to get the condition name
        statement = select(Plan, Prediction).join(Prediction, Plan.prediction_id == Prediction.id).where(Plan.id == plan_id, Plan.user_id == user_id)
        result = session.exec(statement).first()
        
        if not result:
            return None
        
        plan_obj, pred_obj = result
        plan_data = json.loads(plan_obj.content)
        
        # Wrap plan into a structure consistent with the Skin PlanResponse
        # This reduces the amount of specialized logic needed in the frontend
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
            "weekly_summary": plan_data.get("weekly_summary", {
                "key_ingredients": ["Amla", "Brahmi", "Coconut Oil"],
                "key_diet_changes": ["Include nuts", "Reduce salt"],
                "expected_results": "Improved scalp health and hair texture.",
                "continue_after_7_days": "Continue the oiling routine weekly."
            })
        }

def get_all_hair_plans_for_doctor(specialization: Optional[str] = None):
    """Fetch all hair plans waiting for review (SQLite)."""
    with Session(engine) as session:
        # Filtering logic: Only unchecked plans
        statement = select(Plan, User, Prediction).join(User, Plan.user_id == User.id).join(Prediction, Plan.prediction_id == Prediction.id).where(Plan.is_doctor_vetted == False).order_by(Plan.timestamp.desc())
        
        results = session.exec(statement).all()
        plans = []
        for plan_obj, user_obj, pred_obj in results:
            plans.append({
                "id": str(plan_obj.id),
                "plan_id": str(plan_obj.id),
                "type": "hair",
                "patient_name": user_obj.username,
                "patient_email": user_obj.email,
                "title": f"7-Day {pred_obj.condition} Care Plan",
                "dosha_focus": "Ayurvedic Hair Care",
                "created_at": plan_obj.timestamp.isoformat(),
                "is_doctor_vetted": plan_obj.is_doctor_vetted,
            })
        return plans

def get_reviewed_hair_plans_for_doctor(specialization: Optional[str] = None):
    """Fetch all reviewed hair plans (SQLite)."""
    with Session(engine) as session:
        statement = select(Plan, User, Prediction).join(User, Plan.user_id == User.id).join(Prediction, Plan.prediction_id == Prediction.id).where(Plan.is_doctor_vetted == True).order_by(Plan.timestamp.desc())
        
        results = session.exec(statement).all()
        plans = []
        for plan_obj, user_obj, pred_obj in results:
            plans.append({
                "id": str(plan_obj.id),
                "plan_id": str(plan_obj.id),
                "type": "hair",
                "patient_name": user_obj.username,
                "patient_email": user_obj.email,
                "title": f"7-Day {pred_obj.condition} Care Plan",
                "dosha_focus": "Ayurvedic Hair Care",
                "created_at": plan_obj.timestamp.isoformat(),
                "is_doctor_vetted": plan_obj.is_doctor_vetted,
                "doctor_name": plan_obj.doctor_name
            })
        return plans

async def review_hair_plan_by_doctor(plan_id: str, request: Dict, doctor_name: str):
    """Update a hair plan with doctor review notes."""
    try:
        p_id = int(plan_id)
    except ValueError:
        raise ValueError("Invalid Plan ID format")

    with Session(engine) as session:
        statement = select(Plan).where(Plan.id == p_id)
        plan_obj = session.exec(statement).first()
        if not plan_obj:
            raise ValueError(f"Plan {plan_id} not found")
        
        # Update metadata
        plan_obj.is_doctor_vetted = request.get("is_doctor_vetted", True)
        plan_obj.doctor_notes = request.get("doctor_notes")
        plan_obj.doctor_name = doctor_name
        
        # If the doctor provided a modified plan, update the content
        if "modified_plan" in request and request["modified_plan"]:
            # Strip IDs to avoid schema issues on save back to SQLite
            modified = request["modified_plan"]
            if "id" in modified: del modified["id"]
            if "plan_id" in modified: del modified["plan_id"]
            plan_obj.content = json.dumps(modified)
            
        session.add(plan_obj)
        session.commit()
        session.refresh(plan_obj)
        
        return {"status": "success", "message": "Hair plan updated successfully"}
