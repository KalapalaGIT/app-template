from pydantic import BaseModel, EmailStr
from typing import Optional
from uuid import UUID

class UserSignUp(BaseModel):
    email: EmailStr
    password: str
    fullName: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: UUID
    email: str
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None

class SessionResponse(BaseModel):
    access_token: str
    refresh_token: str
    expires_in: int
    user: UserResponse
