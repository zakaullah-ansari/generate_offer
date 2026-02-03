# app/main.py

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from docxtpl import DocxTemplate
from datetime import date

app = FastAPI()

# -----------------------------
# CORS CONFIG (IMPORTANT)
# -----------------------------
# This allows React (localhost:5173) to talk to FastAPI (localhost:8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for development only
    allow_credentials=True,
    allow_methods=["*"],  # allows POST, OPTIONS, etc.
    allow_headers=["*"],
)

@app.post("/generate-offer")
def generate_offer(data: dict):
    """
    1. Receive form data from frontend
    2. Open Word template
    3. Replace placeholders
    4. Return generated DOCX
    """

    # Load Word template
    doc = DocxTemplate("templates/offer_template.docx")

    # Auto-fill DATE if not sent
    data["DATE"] = data.get("DATE") or str(date.today())

    # Replace placeholders in Word
    doc.render(data)

    # Save generated file
    output_path = f"generated/Offer_{data['REF_NO']}.docx"
    doc.save(output_path)

    # Send file to frontend (auto-download)
    return FileResponse(
        output_path,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        filename=f"Offer_{data['REF_NO']}.docx"
    )
