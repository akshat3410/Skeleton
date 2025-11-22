from fastapi import APIRouter, HTTPException, Depends
from typing import Annotated
from database import supabase
from models.schemas import Cart, CartItemCreate, CartItem
from dependencies import get_current_user
from uuid import uuid4

router = APIRouter(prefix="/cart", tags=["Cart"])

@router.get("/", response_model=Cart)
async def get_cart(current_user: Annotated[dict, Depends(get_current_user)]):
    user_id = current_user["id"]
    
    # Get or create cart
    cart_response = supabase.table("carts").select("*").eq("user_id", str(user_id)).execute()
    
    if not cart_response.data:
        # Create new cart
        new_cart = {"user_id": str(user_id)}
        cart_response = supabase.table("carts").insert(new_cart).execute()
    
    cart = cart_response.data[0]
    
    # Get items
    items_response = supabase.table("cart_items").select("*, product:products(*)").eq("cart_id", cart["id"]).execute()
    cart["items"] = items_response.data
    
    return cart

@router.post("/items", response_model=Cart)
async def add_to_cart(item: CartItemCreate, current_user: Annotated[dict, Depends(get_current_user)]):
    user_id = current_user["id"]
    
    # Get cart
    cart_response = supabase.table("carts").select("*").eq("user_id", str(user_id)).execute()
    if not cart_response.data:
        # Create new cart if not exists
        new_cart = {"user_id": str(user_id)}
        cart_response = supabase.table("carts").insert(new_cart).execute()
    
    cart = cart_response.data[0]
    
    # Check if item exists
    existing_item = supabase.table("cart_items").select("*").eq("cart_id", cart["id"]).eq("product_id", str(item.product_id)).execute()
    
    if existing_item.data:
        # Update quantity
        new_quantity = existing_item.data[0]["quantity"] + item.quantity
        supabase.table("cart_items").update({"quantity": new_quantity}).eq("id", existing_item.data[0]["id"]).execute()
    else:
        # Add new item
        new_item = {
            "cart_id": cart["id"],
            "product_id": str(item.product_id),
            "quantity": item.quantity
        }
        supabase.table("cart_items").insert(new_item).execute()
    
    # Return updated cart
    items_response = supabase.table("cart_items").select("*, product:products(*)").eq("cart_id", cart["id"]).execute()
    cart["items"] = items_response.data
    return cart

@router.delete("/items/{product_id}", response_model=Cart)
async def remove_from_cart(product_id: str, current_user: Annotated[dict, Depends(get_current_user)]):
    user_id = current_user["id"]
    
    cart_response = supabase.table("carts").select("*").eq("user_id", str(user_id)).execute()
    if not cart_response.data:
        raise HTTPException(status_code=404, detail="Cart not found")
    
    cart = cart_response.data[0]
    
    supabase.table("cart_items").delete().eq("cart_id", cart["id"]).eq("product_id", product_id).execute()
    
    # Return updated cart
    items_response = supabase.table("cart_items").select("*, product:products(*)").eq("cart_id", cart["id"]).execute()
    cart["items"] = items_response.data
    return cart
