from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from uuid import UUID

class ProductBase(BaseModel):
    name: str
    description: str
    price: float
    image_url: str

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class OrderItemBase(BaseModel):
    product_id: UUID
    product_name: str
    product_price: float
    quantity: int = 1

class OrderItemCreate(OrderItemBase):
    pass

class OrderItem(OrderItemBase):
    id: UUID
    order_id: UUID

    class Config:
        from_attributes = True

class OrderBase(BaseModel):
    total_amount: float

class OrderCreate(OrderBase):
    items: list[OrderItemCreate]

class Order(OrderBase):
    id: UUID
    user_id: UUID
    status: str
    created_at: datetime
    items: Optional[list[OrderItem]] = []

    class Config:
        from_attributes = True

# Auth Schemas
class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    password: str
    full_name: Optional[str] = None
    role: str = "user"

class UserLogin(UserBase):
    password: str

class User(UserBase):
    id: UUID
    full_name: Optional[str] = None
    role: str = "user"
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Payment Schemas
class PaymentIntentRequest(BaseModel):
    amount: float  # Amount in dollars

class PaymentIntentResponse(BaseModel):
    client_secret: str
    payment_intent_id: str

class PaymentStatus(BaseModel):
    payment_intent_id: str
    status: str
    amount: float

# Password Reset Schemas
class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

class VerifyTokenResponse(BaseModel):
    valid: bool
    message: str



# Cart Schemas
class CartItemBase(BaseModel):
    product_id: UUID
    quantity: int = 1

class CartItemCreate(CartItemBase):
    pass

class CartItem(CartItemBase):
    id: UUID
    cart_id: UUID
    product: Optional[Product] = None # For response

    class Config:
        from_attributes = True

class Cart(BaseModel):
    id: UUID
    user_id: UUID
    items: list[CartItem] = []

    class Config:
        from_attributes = True
