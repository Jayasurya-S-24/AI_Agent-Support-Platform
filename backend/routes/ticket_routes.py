from flask import Blueprint, request, jsonify
from middleware.auth_middleware import token_required
from services.ticket_service import create_ticket

ticket_bp = Blueprint("ticket_bp", __name__)

@ticket_bp.post("/")
@token_required
def create_ticket_route():
    data = request.get_json()
    actor_id = request.user.get("id")
    response, status = create_ticket(data, actor_id)
    return jsonify(response), status