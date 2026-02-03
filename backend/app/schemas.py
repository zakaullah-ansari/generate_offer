import datetime
from pydantic import BaseModel

class OfferData(BaseModel):
    REF_NO: int
    DATE: datetime.date

    CLIENT_NAME: str
    CLIENT_ADDRESS1: str
    CLIENT_ADDRESS2: str
    CLIENT_ADDRESS3: str
    CONTACT_PERSON: str
    
    PROJECT_NAME: str
    LOCATION: str
    NATURE_OF_DEVELOPMENT: str
    TOTAL_BUILTUP_AREA: str
    DESIGN_ARCHITECT: str
    STRUCTURAL_CONSULTANT: str
    PM_CONSULTANTS: str
    POWER_SUPPLIER: str
    WATER_SOURCE : str
