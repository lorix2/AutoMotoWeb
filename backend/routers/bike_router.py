from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from ..db import get_db

from ..services.bike_services import get_all_bikes
from ..schemas.bike import BikeRead
from ..models.bike import Bike

router = APIRouter(prefix="/bikes", tags=["bikes"])

@router.get("/", response_model=List[BikeRead])
def read_bikes(
    db: Session = Depends(get_db),
    
):
    return get_all_bikes(db)