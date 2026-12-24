from sqlalchemy import Column, Integer, String, ForeignKey
from ..config import Base

class Bike(Base):
    __tablename__ = "bikes"

    id = Column(Integer, primary_key=True, index=True)
    brand = Column(String, nullable=False)
    models = Column(String, nullable=False)
    year = Column(Integer, nullable=True)
    cylindree = Column(Integer, nullable=True)
    image_url = Column(String, nullable=True)
    description = Column(String, nullable=True)

class UserBike(Base):
    __tablename__ = "user_bikes"

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    bike_id = Column(Integer, ForeignKey("bikes.id", ondelete="CASCADE"), primary_key=True)
