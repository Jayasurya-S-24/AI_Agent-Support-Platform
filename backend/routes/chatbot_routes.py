from flask import Blueprint, request, jsonify
from services.chatbot_service import chatbot_reply

chatbot_bp = Blueprint("chatbot_bp", __name__)

@chatbot_bp.post("/")
def chat():
    data = request.get_json()
    return jsonify(chatbot_reply(data.get("message", ""))), 200