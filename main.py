from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from apps.routes.hair_routes import router as hair_router
from apps.routes.chatbot_routes import router as chatbot_router
from apps.routes.treatment_routes import router as treatment_router
from apps.routes.plan_routes import router as plan_router
from apps.utils.scheduler import start_scheduler
from apps.db.database import create_db_and_tables, seed_initial_data

@asynccontextmanager
async def lifespan(apps: FastAPI):
    # Startup tasks
    create_db_and_tables()
    seed_initial_data()
    start_scheduler()
    yield
    # Shutdown logic (close scheduler if needed)

apps = FastAPI(title="AyurPulse Hair Extension App", description="Standalone testing for the Hair Prediction Backend extensions.", lifespan=lifespan)
 
apps.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the newly created routers
apps.include_router(hair_router)
apps.include_router(chatbot_router)
apps.include_router(treatment_router)
apps.include_router(plan_router)

@apps.get("/")
def read_root():
    return {"message": "Welcome to the AyurPulse Hair API! Visit /docs to test the endpoints."}
