from pydantic import BaseModel
from typing import Optional


class ServiceCreate(BaseModel):
    name: str
    category: str
    latitude: float
    longitude: float
    rating: Optional[float] = None


class ServiceResponse(BaseModel):
    id: int
    name: str
    category: str
    rating: Optional[float]

    class Config:
        from_attributes = True
        
class ServiceUpdate(BaseModel):
    name: str
    category: str
    latitude: float
    longitude: float
    rating: float | None = None