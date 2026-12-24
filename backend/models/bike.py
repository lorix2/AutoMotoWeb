from sqlalchemy import Column, Integer, String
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