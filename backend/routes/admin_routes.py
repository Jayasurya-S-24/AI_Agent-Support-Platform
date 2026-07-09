from flask import Blueprint, jsonify

admin_bp = Blueprint("admin_bp", __name__)

@admin_bp.get("/")
def admin_home():
    return jsonify({"message": "Admin API working"})