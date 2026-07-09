from flask import Blueprint, request, jsonify
from services.auth_service import signup_user, login_user

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.post("/signup")
def signup():
    data = request.get_json()
    response, status = signup_user(data)
    return jsonify(response), status

@auth_bp.post("/login")
def login():
    data = request.get_json()
    response, status = login_user(data)
    return jsonify(response), status