from flask import Blueprint, jsonify
from middleware.auth_middleware import token_required
from models.ticket_model import Ticket
from database.db import db
from services.n8n_service import trigger_n8n_email_workflow

email_bp = Blueprint("email_bp", __name__)

@email_bp.post("/send/<int:ticket_id>")
@token_required
def send_ticket_mail(ticket_id):
    role = request.user.get("role")
    if role not in ["EMAIL_TEAM", "ADMIN"]:
        return jsonify({"error": "Unauthorized"}), 403

    ticket = Ticket.query.get(ticket_id)
    if not ticket:
        return jsonify({"error": "Ticket not found"}), 404

    if ticket.priority != "MEDIUM":
        return jsonify({"error": "Mail allowed only for MEDIUM priority tickets"}), 400

    response, status = trigger_n8n_email_workflow(ticket)

    if status in [200, 201]:
        ticket.mail_status = "SENT"
        db.session.commit()

    return jsonify({
        "ticket_id": ticket.id,
        "mail_status": ticket.mail_status,
        "n8n_response": response
    }), status