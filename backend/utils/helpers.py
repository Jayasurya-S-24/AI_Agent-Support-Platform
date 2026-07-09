import jwt
from datetime import datetime, timedelta
from flask import current_app

def generate_jwt(payload):
    payload["exp"] = datetime.utcnow() + timedelta(hours=12)
    return jwt.encode(payload, current_app.config["JWT_SECRET"], algorithm="HS256")

def decode_jwt(token):
    return jwt.decode(token, current_app.config["JWT_SECRET"], algorithms=["HS256"])