from sqlalchemy.orm import Session
from ..models.bike import Bike, UserBike

def get_all_bikes(db: Session):
    return db.query(Bike).all()

def create_bike(
    db: Session,
    brand: str,
    models: str,
    year: int,
    cylindree: int,
    image_url: str,
    description: str
):
    bike = Bike(
        brand=brand,
        models=models,
        year=year,
        cylindree=cylindree,
        image_url=image_url,
        description=description
    )
    db.add(bike)
    db.commit()
    db.refresh(bike)
    return bike

def get_bike_by_id(db: Session, bike_id: int):
    return db.query(Bike).filter(Bike.id == bike_id).first()

def update_bike(
    db: Session,
    bike_id: int,
    brand: str,
    models: str,
    year: int,
    cylindree: int,
    image_url: str,
    description: str,
):
    bike = db.query(Bike).filter(Bike.id == bike_id).first()
    if not bike:
        return None
    bike.brand = brand
    bike.models = models
    bike.year = year
    bike.cylindree = cylindree
    bike.image_url = image_url
    bike.description = description
    db.commit()
    db.refresh(bike)
    return bike


def delete_bike(db: Session, bike_id: int):
    bike = db.query(Bike).filter(Bike.id == bike_id).first()
    if not bike:
        return False
    db.delete(bike)
    db.commit()
    return True

def user_owns_bike(db: Session, user_id: int, bike_id: int):
    bike = db.query(UserBike).filter(UserBike.user_id == user_id, UserBike.bike_id == bike_id).first()
    return bike is not None

def add_remove_bike_user(db: Session, user_id: int, bike_id: int):
    bike = db.query(UserBike).filter(UserBike.user_id == user_id, UserBike.bike_id == bike_id).first()

    if bike:
        db.delete(bike)
        db.commit()
        return False
    new_bike = UserBike(user_id=user_id, bike_id=bike_id)
    db.add(new_bike)
    db.commit()
    return True    

def get_user_bikes(db: Session, user_id: int):
    return (
        db.query(Bike)
        .join(UserBike, UserBike.bike_id == Bike.id)
        .filter(UserBike.user_id == user_id)
        .all()
    )
