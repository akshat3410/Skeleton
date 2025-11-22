from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import products, orders, auth, cart, payment

from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from starlette.requests import Request
import os
from dotenv import load_dotenv

load_dotenv()

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Coffee Café API", description="API for Coffee Shop Web App")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS Configuration
# In production, set ALLOWED_ORIGINS environment variable to your domain
allowed_origins_env = os.getenv("ALLOWED_ORIGINS", "").split(",")
origins = [origin.strip() for origin in allowed_origins_env if origin.strip()] or [
    "http://localhost:5173",  # Vite Frontend (development)
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products.router)
app.include_router(orders.router)
app.include_router(auth.router)
app.include_router(cart.router)
app.include_router(payment.router)

@app.get("/")
async def root():
    return {"message": "Welcome to Coffee Café API"}
