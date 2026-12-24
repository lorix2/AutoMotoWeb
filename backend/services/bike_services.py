from sqlalchemy.orm import Session
from ..models.bike import Bike

def get_all_bikes(db: Session):
    return db.query(Bike).all()