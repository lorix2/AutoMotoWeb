from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from ..db import get_db

from ..services.bike_services import get_all_bikes, create_bike, get_bike_by_id, update_bike, delete_bike
from ..schemas.bike import BikeRead, BikeCreate
from ..models.bike import Bike

router = APIRouter(prefix="/bikes", tags=["bikes"])

@router.get("/", response_model=List[BikeRead])
def read_bikes(
    db: Session = Depends(get_db),
    
):
    return get_all_bikes(db)

@router.post("/", response_model=BikeRead, status_code=status.HTTP_201_CREATED)
def add_bike(
    bike: BikeCreate,
    db: Session = Depends(get_db),
    
):
    return create_bike(
        db,
        brand=bike.brand,
        models=bike.models,
        year=bike.year,
        cylindree=bike.cylindree,
        image_url=bike.image_url,
        description=bike.description,
    )

@router.get("/{bike_id}", response_model=BikeRead)
def read_bike(bike_id: int, db: Session = Depends(get_db)):
    bike = get_bike_by_id(db, bike_id)
    if not bike:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Moto introuvable"
        )
    return bike

@router.put("/{bike_id}", response_model=BikeRead)
def edit_bike(
    bike_id: int,
    bike: BikeCreate,
    db: Session = Depends(get_db),
):
    updated = update_bike(
        db,
        bike_id=bike_id,
        brand=bike.brand,
        models=bike.models,
        year=bike.year,
        cylindree=bike.cylindree,
        image_url=bike.image_url,
        description=bike.description,
    )
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Moto introuvable",
        )
    return updated


@router.delete("/{bike_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_bike(
    bike_id: int,
    db: Session = Depends(get_db),
):
    
    deleted = delete_bike(db, bike_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Moto introuvable",
        )
    return None