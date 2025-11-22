import os
from fastapi import APIRouter, HTTPException, Header, Request
from typing import Annotated
import stripe
from dotenv import load_dotenv
from models.schemas import PaymentIntentRequest, PaymentIntentResponse, PaymentStatus
from dependencies import get_current_user
from typing import Annotated
from fastapi import Depends

load_dotenv()

# Initialize Stripe
stripe.api_key = os.getenv("STRIPE_SECRET_KEY")
if not stripe.api_key:
    raise ValueError("STRIPE_SECRET_KEY environment variable is required. Please set it in your .env file.")

STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")

router = APIRouter(prefix="/payment", tags=["Payment"])

@router.post("/create-intent", response_model=PaymentIntentResponse)
async def create_payment_intent(
    request: PaymentIntentRequest, 
    current_user: Annotated[dict, Depends(get_current_user)]
):
    """
    Create a Stripe PaymentIntent for the checkout amount.
    Amount is provided in dollars and converted to cents.
    Requires authentication.
    """
    try:
        # Validate amount
        if request.amount <= 0:
            raise HTTPException(status_code=400, detail="Amount must be greater than 0")
        if request.amount > 10000:  # $10,000 limit
            raise HTTPException(status_code=400, detail="Amount exceeds maximum allowed")
        
        # Convert dollars to cents (Stripe expects smallest currency unit)
        amount_cents = int(request.amount * 100)
        
        # Create a PaymentIntent with user metadata
        intent = stripe.PaymentIntent.create(
            amount=amount_cents,
            currency="usd",
            automatic_payment_methods={"enabled": True},
            metadata={
                "user_id": str(current_user["id"]),
                "user_email": current_user["email"]
            }
        )
        
        return PaymentIntentResponse(
            client_secret=intent.client_secret,
            payment_intent_id=intent.id
        )
    except stripe.error.StripeError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Payment intent creation failed: {str(e)}")

@router.get("/status/{payment_intent_id}", response_model=PaymentStatus)
async def get_payment_status(payment_intent_id: str):
    """
    Retrieve the status of a payment intent.
    """
    try:
        intent = stripe.PaymentIntent.retrieve(payment_intent_id)
        
        return PaymentStatus(
            payment_intent_id=intent.id,
            status=intent.status,
            amount=intent.amount / 100  # Convert cents back to dollars
        )
    except stripe.error.StripeError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve payment status: {str(e)}")

@router.post("/webhook")
async def stripe_webhook(request: Request):
    """
    Handle Stripe webhook events (payment confirmations, failures, etc.)
    """
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")
    
    if not STRIPE_WEBHOOK_SECRET:
        # If webhook secret not configured, just log and return success
        # In production, you MUST verify webhooks
        print("Warning: Webhook secret not configured")
        return {"status": "success"}
    
    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, STRIPE_WEBHOOK_SECRET
        )
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid payload")
    except stripe.error.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid signature")
    
    # Handle the event
    if event.type == "payment_intent.succeeded":
        payment_intent = event.data.object
        print(f"PaymentIntent {payment_intent.id} succeeded!")
        # Here you could update order status in database
        
    elif event.type == "payment_intent.payment_failed":
        payment_intent = event.data.object
        print(f"PaymentIntent {payment_intent.id} failed!")
        # Here you could mark order as failed
    
    return {"status": "success"}
