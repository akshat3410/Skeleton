from fastapi import APIRouter, HTTPException, Depends
from typing import List, Annotated
from database import supabase
from models.schemas import Order, OrderCreate, OrderItem
from uuid import uuid4
from dependencies import get_current_user

router = APIRouter(prefix="/orders", tags=["Orders"])

@router.post("/", response_model=Order)
async def create_order(order: OrderCreate, current_user: Annotated[dict, Depends(get_current_user)]):
    user_id = current_user["id"]
    
    # Validate total amount
    calculated_total = sum(item.product_price * item.quantity for item in order.items)
    if abs(calculated_total - order.total_amount) > 0.01:  # Allow for floating point precision
        raise HTTPException(status_code=400, detail="Total amount mismatch")
    
    # Create order
    order_data = {
        "user_id": str(user_id),
        "status": "pending",
        "total_amount": order.total_amount
    }
    
    order_response = supabase.table("orders").insert(order_data).execute()
    created_order = order_response.data[0]
    order_id = created_order["id"]
    
    # Create order items
    order_items = []
    for item in order.items:
        item_data = {
            "order_id": order_id,
            "product_id": str(item.product_id),
            "product_name": item.product_name,
            "product_price": item.product_price,
            "quantity": item.quantity
        }
        order_items.append(item_data)
    
    if order_items:
        items_response = supabase.table("order_items").insert(order_items).execute()
        created_order["items"] = items_response.data
    else:
        created_order["items"] = []
    
    return created_order

@router.get("/my-orders", response_model=List[Order])
async def get_my_orders(current_user: Annotated[dict, Depends(get_current_user)]):
    user_id = current_user["id"]
        
    # Get orders with their items
    orders_response = supabase.table("orders").select("*").eq("user_id", str(user_id)).execute()
    orders = orders_response.data
    
    # Fetch items for each order
    for order in orders:
        items_response = supabase.table("order_items").select("*").eq("order_id", order["id"]).execute()
        order["items"] = items_response.data
    
    return orders
