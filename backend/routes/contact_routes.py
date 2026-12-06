import re
from flask import Blueprint, jsonify, request

from models import ContactMessage, db

contact_bp = Blueprint("contact", __name__, url_prefix="/api")

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@contact_bp.route("/contact", methods=["POST"])
def submit_contact():
    """Validate and persist a visitor contact message into SQL."""
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    name = str(payload.get("name") or "").strip()
    email = str(payload.get("email") or "").strip()
    subject = str(payload.get("subject") or "").strip()
    message = str(payload.get("message") or "").strip()

    if not name:
        return jsonify({"error": "Nama wajib diisi."}), 400
    if not email or not EMAIL_PATTERN.match(email):
        return jsonify({"error": "Alamat email tidak valid."}), 400
    if not message:
        return jsonify({"error": "Pesan wajib diisi."}), 400

    contact_entry = ContactMessage(
        name=name[:150],
        email=email[:150],
        subject=subject[:200] if subject else None,
        message=message,
    )
    db.session.add(contact_entry)
    db.session.commit()

    return jsonify(
        {
            "status": "success",
            "message": "Terima kasih! Pesan Anda telah tersimpan.",
            "data": contact_entry.to_dict(),
        }
    ), 201
