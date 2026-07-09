from flask import Blueprint, request, jsonify
from services.ticket_service import create_ticket

integration_bp = Blueprint("integration_bp", __name__)

@integration_bp.post("/webhook/ticket")
def create_ticket_from_integration():
    payload = request.get_json()

    normalized = {
        "customer_id": payload.get("customer_id"),
        "customer_email": payload.get("customer_email"),
        "subject": payload.get("subject", "External Complaint"),
        "description": payload.get("description", payload.get("body", "")),
        "source_channel": payload.get("source_channel", "portal")
    }

    response, status = create_ticket(normalized)
    return jsonify(response), status