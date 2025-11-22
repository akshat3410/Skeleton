import os
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

# Email service configuration
SENDGRID_API_KEY = os.getenv("SENDGRID_API_KEY")
FROM_EMAIL = os.getenv("FROM_EMAIL", "noreply@coffeecafe.com")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

def send_password_reset_email(to_email: str, reset_token: str) -> bool:
    """
    Send password reset email to user.
    Falls back to console logging if SendGrid is not configured.
    """
    reset_link = f"{FRONTEND_URL}/reset-password?token={reset_token}"
    
    # If SendGrid is not configured, log to console (development mode)
    if not SENDGRID_API_KEY:
        print("\n" + "="*80)
        print("📧 PASSWORD RESET EMAIL (Development Mode - No Email Service Configured)")
        print("="*80)
        print(f"To: {to_email}")
        print(f"Subject: Reset Your Password - Coffee Café")
        print(f"\nReset Link: {reset_link}")
        print(f"\nThis link will expire in 15 minutes.")
        print("="*80 + "\n")
        return True
    
    # Production: Send via SendGrid
    try:
        from sendgrid import SendGridAPIClient
        from sendgrid.helpers.mail import Mail
        
        html_content = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #6B4423;">Reset Your Password</h2>
            <p>We received a request to reset your password for your Coffee Café account.</p>
            <p>Click the button below to reset your password:</p>
            
            <a href="{reset_link}" 
               style="display: inline-block; padding: 12px 24px; background: #6B4423; 
                      color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">
                Reset Password
            </a>
            
            <p style="color: #666; font-size: 14px;">
                This link will expire in 15 minutes.
            </p>
            
            <p style="color: #666; font-size: 14px;">
                If you didn't request this, you can safely ignore this email. 
                Your password will not be changed.
            </p>
            
            <p style="color: #999; font-size: 12px; margin-top: 40px;">
                If the button doesn't work, copy and paste this link:<br>
                <a href="{reset_link}" style="color: #6B4423;">{reset_link}</a>
            </p>
        </div>
        """
        
        message = Mail(
            from_email=FROM_EMAIL,
            to_emails=to_email,
            subject='Reset Your Password - Coffee Café',
            html_content=html_content
        )
        
        sg = SendGridAPIClient(SENDGRID_API_KEY)
        response = sg.send(message)
        
        return response.status_code == 202
        
    except Exception as e:
        print(f"Error sending email: {e}")
        # Log the reset link for debugging
        print(f"Reset link (email failed): {reset_link}")
        return False
