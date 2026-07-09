from flask import Blueprint, jsonify
from middleware.auth_middleware import token_required
from middleware.role_middleware import roles_required
from services.analytics_service import get_dashboard_metrics

analytics_bp = Blueprint("analytics_bp", __name__)

@analytics_bp.get("/dashboard")
@token_required
@roles_required("ADMIN")
def dashboard_metrics():
    return jsonify(get_dashboard_metrics()), 200