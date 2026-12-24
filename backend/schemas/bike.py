from pydantic import BaseModel
from typing import Optional

class BikeBase(BaseModel):
    brand: str
    models: str
    year: int
    cylindree: int
    image_url: Optional[str] = None
    description: str

class BikeCreate(BikeBase):
    pass

class BikeRead(BikeBase):
    id: int

    class Config:
        from_attributes = True
