"""
Central configuration for Eran Transport & Construction Equipment Rental.
Update this file to change prices, contact info, or service areas.
"""

BUSINESS_NAME = "ערן הובלות והשכרת ציוד חומרי בניין"
BUSINESS_NAME_EN = "Eran Transport & Construction Equipment Rental"
ADDRESS = "שד' הלל 54, מודיעין עילית"
PHONE = "0533615428"           # TODO: Replace with actual phone number
WHATSAPP = "972533615428"        # TODO: Replace with actual number (international format, no +)
EMAIL = "jerbimatan@gmail.com"                        # Optional: add email address

SERVICE_AREAS = ["מודיעין עילית", "שילת", "מודיעין"]

# Pricing (ILS, excl. VAT)
PRICES = {
    "high_crane": {
        "name": "מנוף גבוה (קומה 2+)",
        "price": 600,
        "unit": "שעה",
        "description": "הובלת חומרים והרמתם לגובה קומה 2 ומעלה",
    },
    "low_crane": {
        "name": "מנוף נמוך (עד קומה 2)",
        "price": 300,
        "unit": "שעה",
        "description": "הובלת חומרים והרמתם לגובה עד קומה 2",
    },
    "bobcat": {
        "name": "בובקט",
        "price": 1200,
        "unit": "יום",
        "description": "שכירת בובקט ליום עבודה מלא",
    },
    "forklift": {
        "name": "מלגזה",
        "price": 1200,
        "unit": "יום",
        "description": "שכירת מלגזה ליום עבודה מלא",
    },
}

TRANSPORT_FEE = {
    "price": 300,
    "description": "דמי הובלה (בובקט/מלגזה לאתר)",
}

# CORS allowed origins — update for production deployment
ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
]
