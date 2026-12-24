from pydantic import BaseModel
from typing import Optional

class BikeBase(BaseModel):
    brand: str
    models: str
    year: Optional[int] = None
    cylindree: Optional[int] = None
    image_url: Optional[str] = None
    description: Optional[str] = None

class BikeRead(BikeBase):
    id: int

    class Config:
        from_attributes = True
