from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine

from app.routes import student_routes
from app.routes import attendance_routes
from app.routes import recognition_routes


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Smart Attendance AI",
    version="1.0.0"
)


# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# Routes

app.include_router(
    student_routes.router
)


app.include_router(
    attendance_routes.router
)


app.include_router(
    recognition_routes.router
)



@app.get("/")
def home():

    return {
        "message": "Smart Attendance AI Backend Running"
    }