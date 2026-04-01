from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime

class ExampleItemCreate(BaseModel):
    title: str

class ExampleItemUpdate(BaseModel):
    title: Optional[str] = None

class ExampleItemResponse(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    created_at: datetime
