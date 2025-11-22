from fastapi import Depends, HTTPException, status, Request
from fastapi.security import OAuth2PasswordBearer
from typing import Annotated
from database import supabase
from auth.jwt import verify_token
from models.schemas import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

async def get_current_user(request: Request):
    token = request.cookies.get("access_token")
    if not token:
        # Try header as fallback
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]
        else:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        email = verify_token(token, credentials_exception)
    except Exception:
        raise credentials_exception

    response = supabase.table("users").select("*").eq("email", email).execute()
    if not response.data:
        raise credentials_exception
    
    user = response.data[0]
    return user

async def get_current_admin_user(current_user: Annotated[dict, Depends(get_current_user)]):
    if current_user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="The user doesn't have enough privileges"
        )
    return current_user
