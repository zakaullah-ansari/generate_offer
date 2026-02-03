
from docxtpl import DocxTemplate
from pathlib import Path

TEMPLATE_PATH = Path("templates/offer_template.docx")

def generate_offer(data: dict) -> Path:
    doc = DocxTemplate(TEMPLATE_PATH)

    doc.render(data)

    output_path = Path("generated/") / f"Offer_{data['REF_NO']}.docx"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(output_path)

    return output_path

