from pydantic import BaseModel
from typing import Optional


class ContactFormRequest(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    service: Optional[str] = None
    message: str


class ContactFormResponse(BaseModel):
    success: bool
    message: str
