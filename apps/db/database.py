from sqlmodel import SQLModel, Field, create_engine, Session, select
from typing import Optional, List, Dict
import datetime
import json

sqlite_file_name = "database.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"

engine = create_engine(sqlite_url, echo=False)

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    email: str
    role: str # "patient" or "doctor"
    specialization: Optional[str] = None # e.g., "hair"

class Prediction(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    condition: str
    confidence: float
    all_scores_json: str # Store as JSON string
    type: str = "hair"
    timestamp: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)

    @property
    def all_scores(self) -> Dict:
        return json.loads(self.all_scores_json)

class Plan(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    prediction_id: int = Field(foreign_key="prediction.id")
    user_id: int = Field(foreign_key="user.id")
    content: str
    is_doctor_vetted: bool = Field(default=False)
    vetted_by_doctor_id: Optional[int] = Field(default=None, foreign_key="user.id")
    doctor_notes: Optional[str] = Field(default=None)
    doctor_name: Optional[str] = Field(default=None)
    type: str = "hair" # e.g. "hair"
    timestamp: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

def seed_initial_data():
    with Session(engine) as session:
        # Check if users already exist
        statement = select(User)
        results = session.exec(statement).all()
        if not results:
            # Create a test patient
            patient = User(username="test_patient", email="patient@example.com", role="patient")
            # Create a test hair doctor
            doctor = User(username="hair_doc", email="doctor@hair.com", role="doctor", specialization="hair")
            
            session.add(patient)
            session.add(doctor)
            session.commit()
            print("Database seeded with test accounts.")
