# ערן הובלות והשכרת ציוד חומרי בניין

Full-stack website for **Eran Transport & Construction Equipment Rental**.

- **Backend** — Python / FastAPI
- **Frontend** — React 18 + Tailwind CSS v3 (RTL / Hebrew)

---

## Project Structure

```
.
├── backend/
│   ├── main.py            # FastAPI app entry point
│   ├── config.py          # ⭐ All prices and business details — edit here
│   ├── models.py          # Pydantic request/response models
│   ├── routes/
│   │   └── contact.py     # POST /api/contact endpoint
│   └── requirements.txt
└── frontend/
    ├── index.html
    ├── vite.config.js      # Dev proxy: /api → localhost:8000
    ├── tailwind.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── constants/
        │   └── config.js   # ⭐ Frontend copy of prices & contact info
        └── components/
            ├── Button.jsx
            ├── Header.jsx
            ├── Hero.jsx
            ├── ServiceCard.jsx
            ├── ServicesGrid.jsx
            ├── PriceCalculator.jsx
            ├── ContactForm.jsx
            └── Footer.jsx
```

---

## Quick Start

### 1 — Backend

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the dev server (from the repo root, not inside backend/)
cd ..
uvicorn backend.main:app --reload
```

The API will be available at **http://localhost:8000**.
Interactive docs: http://localhost:8000/api/docs

### 2 — Frontend

```bash
cd frontend

npm install
npm run dev
```

The site will open at **http://localhost:5173**.
All `/api/*` requests are automatically proxied to the FastAPI backend.

---

## Configuration

### Update prices or contact info

| File | What to change |
|------|----------------|
| `backend/config.py` | Prices, transport fee, phone, WhatsApp, address, CORS origins |
| `frontend/src/constants/config.js` | Same data for the frontend (prices, contact, service areas) |

> Both files are intentionally kept in sync manually so each layer stays self-contained.

### Connect the contact form to email / notifications

Open `backend/routes/contact.py` and add your sending logic inside `submit_contact_form`.
Common options: `smtplib` (built-in), [SendGrid](https://sendgrid.com), [Resend](https://resend.com).

---

## Production Notes

- Set `ALLOWED_ORIGINS` in `backend/config.py` to your production domain.
- Build the frontend: `npm run build` → serve the `dist/` folder via a static host or Nginx.
- Run the backend with: `uvicorn backend.main:app --host 0.0.0.0 --port 8000`
