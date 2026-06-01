from fastapi import FastAPI

from app.database import Base, engine

from app.models.service import Service
from app.models.admin import Admin

from app.routers.service_router import router as service_router
from app.auth.auth_router import router as auth_router

from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(service_router)
app.include_router(auth_router)

@app.get("/")
def home():
    return {"message": "Nearby Services Finder API"}