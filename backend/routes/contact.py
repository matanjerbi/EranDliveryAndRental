import logging

from fastapi import APIRouter

from ..models import ContactFormRequest, ContactFormResponse

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/contact", response_model=ContactFormResponse)
async def submit_contact_form(form: ContactFormRequest):
    """
    Handle contact form submissions.
    In production, integrate an email service (smtplib, SendGrid, Resend, etc.)
    or forward to a CRM / WhatsApp API.
    """
    logger.info(
        "Contact form submission — name=%s | phone=%s | service=%s",
        form.name,
        form.phone,
        form.service or "not specified",
    )

    # TODO: Add email / notification integration here
    # Example (smtplib):
    #   send_email(to=ADMIN_EMAIL, subject="פנייה חדשה", body=str(form.dict()))

    return ContactFormResponse(
        success=True,
        message="פנייתך התקבלה בהצלחה! ניצור איתך קשר בהקדם.",
    )
