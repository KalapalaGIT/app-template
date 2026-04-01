# =============================================================================
# Auth Endpoints
# =============================================================================
# Simple wrappers around Supabase GoTrue client.
# =============================================================================

from fastapi import APIRouter, HTTPException
from gotrue.errors import AuthApiError
from app.schemas.auth import UserSignUp, UserLogin, SessionResponse, UserResponse
from app.db.supabase import supabase_client

router = APIRouter()

@router.post("/signup", response_model=SessionResponse)
def sign_up(creds: UserSignUp):
    try:
        res = supabase_client.auth.sign_up({
            "email": creds.email,
            "password": creds.password,
            "options": {
                "data": {
                    "full_name": creds.fullName
                }
            }
        })
        
        if not res.session or not res.user:
            raise HTTPException(status_code=400, detail="Signup failed or email confirmation required.")
            
        user_meta = res.user.user_metadata or {}
        
        return SessionResponse(
            access_token=res.session.access_token,
            refresh_token=res.session.refresh_token,
            expires_in=res.session.expires_in,
            user=UserResponse(
                id=res.user.id,
                email=res.user.email,
                full_name=user_meta.get("full_name"),
                avatar_url=user_meta.get("avatar_url")
            )
        )
    except AuthApiError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/login", response_model=SessionResponse)
def login(creds: UserLogin):
    try:
        res = supabase_client.auth.sign_in_with_password({
            "email": creds.email,
            "password": creds.password
        })
        
        if not res.session or not res.user:
            raise HTTPException(status_code=400, detail="Login failed / Invalid credentials.")
            
        user_meta = res.user.user_metadata or {}
        
        return SessionResponse(
            access_token=res.session.access_token,
            refresh_token=res.session.refresh_token,
            expires_in=res.session.expires_in,
            user=UserResponse(
                id=res.user.id,
                email=res.user.email,
                full_name=user_meta.get("full_name"),
                avatar_url=user_meta.get("avatar_url")
            )
        )
    except AuthApiError as e:
        raise HTTPException(status_code=401, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")
