from fastapi import APIRouter, HTTPException, Depends
from typing import List
from database import supabase
from models.schemas import Product, ProductCreate

router = APIRouter(prefix="/products", tags=["Products"])

@router.get("/", response_model=List[Product])
async def get_products():
    response = supabase.table("products").select("*").execute()
    return response.data

@router.get("/{product_id}", response_model=Product)
async def get_product(product_id: str):
    response = supabase.table("products").select("*").eq("id", product_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Product not found")
    return response.data[0]

# Admin only route (simplified for now)
@router.post("/", response_model=Product)
async def create_product(product: ProductCreate):
    response = supabase.table("products").insert(product.dict()).execute()
    return response.data[0]
