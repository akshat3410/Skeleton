from fastapi import APIRouter, Depends, HTTPException, status, Response, Request
from fastapi.security import OAuth2PasswordRequestForm
from typing import Annotated
from datetime import timedelta
from database import supabase
from models.schemas import User, UserCreate, Token, ForgotPasswordRequest, ResetPasswordRequest, VerifyTokenResponse
from auth.hashing import get_password_hash, verify_password
from auth.jwt import create_access_token, create_refresh_token, ACCESS_TOKEN_EXPIRE_MINUTES, REFRESH_TOKEN_EXPIRE_DAYS
from slowapi import Limiter
from slowapi.util import get_remote_address
from dependencies import get_current_user
from services.email_service import send_password_reset_email
import secrets
from datetime import datetime

limiter = Limiter(key_func=get_remote_address)

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=User)
@limiter.limit("5/minute")
async def register(request: Request, user: UserCreate):
    existing_user = supabase.table("users").select("*").eq("email", user.email).execute()
    if existing_user.data:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed_password = get_password_hash(user.password)

    new_user_data = {
        "email": user.email,
        "hashed_password": hashed_password,
        "full_name": user.full_name,
        "role": "user" # Default role
    }
    
    response = supabase.table("users").insert(new_user_data).execute()
    
    if not response.data:
        raise HTTPException(status_code=500, detail="Failed to create user")
        
    return response.data[0]

@router.post("/login")
@limiter.limit("5/minute")
async def login(request: Request, response: Response, form_data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    # Find user
    db_response = supabase.table("users").select("*").eq("email", form_data.username).execute()
    if not db_response.data:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    user = db_response.data[0]
    
    if not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    # Create tokens
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(data={"sub": user["email"]}, expires_delta=access_token_expires)
    
    refresh_token_expires = timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    refresh_token = create_refresh_token(data={"sub": user["email"]}, expires_delta=refresh_token_expires)
    
    # Set cookies
    response.set_cookie(
        key="access_token", 
        value=access_token, 
        httponly=True, 
        secure=False, # Set to False for localhost (HTTP)
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60
    )
    response.set_cookie(
        key="refresh_token", 
        value=refresh_token, 
        httponly=True, 
        secure=False,
        samesite="lax",
        max_age=REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60
    )
    
    return {"message": "Login successful", "user": user}

@router.post("/refresh")
async def refresh_token(request: Request, response: Response):
    # ... (refresh logic remains same, but importing verify_token from jwt if needed, or using dependency)
    # For brevity, assuming jwt imports are correct or re-implementing briefly
    from auth.jwt import verify_token
    
    refresh_token = request.cookies.get("refresh_token")
    if not refresh_token:
        raise HTTPException(status_code=401, detail="Refresh token missing")
    
    try:
        email = verify_token(refresh_token, HTTPException(status_code=401, detail="Invalid refresh token"))
        
        # Create new access token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        new_access_token = create_access_token(data={"sub": email}, expires_delta=access_token_expires)
        
        response.set_cookie(
            key="access_token", 
            value=new_access_token, 
            httponly=True, 
            secure=False,
            samesite="lax",
            max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60
        )
        return {"message": "Token refreshed"}
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token")
    response.delete_cookie("refresh_token")
    return {"message": "Successfully logged out"}

@router.get("/me", response_model=User)
async def read_users_me(current_user: Annotated[dict, Depends(get_current_user)]):
    return current_user

@router.post("/forgot-password")
@limiter.limit("3/15minutes")
async def forgot_password(request: Request, forgot_request: ForgotPasswordRequest):
    """
    Request a password reset. Sends an email with reset link.
    Always returns success to prevent email enumeration attacks.
    """
    try:
        # Check if user exists
        user_response = supabase.table("users").select("*").eq("email", forgot_request.email).execute()
        
        if user_response.data:
            user = user_response.data[0]
            
            # Generate secure random token
            reset_token = secrets.token_urlsafe(32)
            
            # Token expires in 15 minutes
            expires_at = datetime.utcnow() + timedelta(minutes=15)
            
            # Store token in database
            token_data = {
                "user_id": user["id"],
                "token": reset_token,
                "expires_at": expires_at.isoformat(),
                "used": False
            }
            
            supabase.table("password_reset_tokens").insert(token_data).execute()
            
            # Send reset email
            send_password_reset_email(forgot_request.email, reset_token)
        
        # Always return success (don't reveal if email exists)
        return {"message": "If that email exists, a password reset link has been sent."}
        
    except Exception as e:
        print(f"Error in forgot_password: {e}")
        # Still return success to prevent enumeration
        return {"message": "If that email exists, a password reset link has been sent."}

@router.get("/verify-reset-token/{token}", response_model=VerifyTokenResponse)
async def verify_reset_token(token: str):
    """
    Verify if a reset token is valid and not expired.
    """
    try:
        # Get token from database
        token_response = supabase.table("password_reset_tokens").select("*").eq("token", token).eq("used", False).execute()
        
        if not token_response.data:
            return VerifyTokenResponse(valid=False, message="Invalid or already used token")
        
        token_data = token_response.data[0]
        
        # Check if token is expired
        expires_at = datetime.fromisoformat(token_data["expires_at"].replace('Z', '+00:00'))
        if datetime.utcnow() > expires_at.replace(tzinfo=None):
            return VerifyTokenResponse(valid=False, message="Token has expired")
        
        return VerifyTokenResponse(valid=True, message="Token is valid")
        
    except Exception as e:
        print(f"Error verifying token: {e}")
        return VerifyTokenResponse(valid=False, message="Invalid token")

@router.post("/reset-password")
@limiter.limit("5/minute")
async def reset_password(request: Request, reset_request: ResetPasswordRequest, response: Response):
    """
    Reset password using a valid reset token.
    """
    try:
        # Validate password length
        if len(reset_request.new_password) < 8:
            raise HTTPException(status_code=400, detail="Password must be at least 8 characters")
        
        # Get token from database
        token_response = supabase.table("password_reset_tokens").select("*").eq("token", reset_request.token).eq("used", False).execute()
        
        if not token_response.data:
            raise HTTPException(status_code=400, detail="Invalid or already used token")
        
        token_data = token_response.data[0]
        
        # Check if token is expired
        expires_at = datetime.fromisoformat(token_data["expires_at"].replace('Z', '+00:00'))
        if datetime.utcnow() > expires_at.replace(tzinfo=None):
            raise HTTPException(status_code=400, detail="Token has expired")
        
        # Hash new password
        new_hashed_password = get_password_hash(reset_request.new_password)
        
        # Update user password
        supabase.table("users").update({
            "hashed_password": new_hashed_password
        }).eq("id", token_data["user_id"]).execute()
        
        # Mark token as used
        supabase.table("password_reset_tokens").update({
            "used": True
        }).eq("token", reset_request.token).execute()
        
        # Clear any existing session cookies for security
        response.delete_cookie("access_token")
        response.delete_cookie("refresh_token")
        
        return {"message": "Password reset successful. Please login with your new password."}
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error resetting password: {e}")
        raise HTTPException(status_code=500, detail="Failed to reset password")
