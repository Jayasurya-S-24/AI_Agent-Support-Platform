from flask import Blueprint, request, jsonify
from services.ai_service import analyze_ticket

ai_bp = Blueprint("ai_bp", __name__)

@ai_bp.post("/analyze")
def analyze():
    data = request.get_json()
    result = analyze_ticket(data["subject"], data["description"])
    return jsonify(result), 200