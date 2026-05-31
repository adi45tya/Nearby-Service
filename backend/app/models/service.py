from sqlalchemy import Column, Integer, String, Float, DateTime
from geoalchemy2 import Geometry
from datetime import datetime

from app.database import Base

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
        default=datetime.utcnow
    )