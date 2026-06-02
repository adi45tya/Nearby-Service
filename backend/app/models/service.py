from sqlalchemy import Column, Integer, String, Float, DateTime
from geoalchemy2 import Geometry
from datetime import datetime, timedelta
from app.database import Base

def get_ist_time():
    return datetime.utcnow() + timedelta(hours=5, minutes=30)
class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True)

    name = Column(String, nullable=False)

    category = Column(String, nullable=False)

    location = Column(
        Geometry("POINT", srid=4326),
        nullable=False
    )

    rating = Column(Float)

    created_at = Column(
        DateTime,
        default=get_ist_time
    )