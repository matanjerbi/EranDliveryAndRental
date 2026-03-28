"""
Eran Transport & Construction Equipment Rental – Backend API
============================================================
Run locally:
    uvicorn backend.main:app --reload

The API is served on http://localhost:8000.
The frontend dev server proxies /api/* to this port automatically.
"""

import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import ALLOWED_ORIGINS, BUSINESS_NAME_EN
from .routes.contact import router as contact_router

logging.basicConfig(level=logging.INFO)

app = FastAPI(
    title=f"{BUSINESS_NAME_EN} API",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact_router, prefix="/api")


@app.get("/api/health", tags=["health"])
async def health_check():
    return {"status": "ok", "service": BUSINESS_NAME_EN}
