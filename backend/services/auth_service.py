from models.user_model import User
from database.db import db
from utils.helpers import generate_jwt
from utils.validators import validate_signup

def signup_user(data):
    if not validate_signup(data):
        return {"error": "Missing required fields"}, 400

    existing = User.query.filter_by(email=data["email"]).first()
    if existing:
        return {"error": "Email already registered"}, 409

    user = User(
        name=data["name"],
        email=data["email"],
        role=data.get("role", "CUSTOMER")
    )
    user.set_password(data["password"])
    db.session.add(user)
    db.session.commit()

    return {"message": "User created successfully"}, 201

def login_user(data):
    user = User.query.filter_by(email=data.get("email")).first()
    if not user or not user.verify_password(data.get("password", "")):
        return {"error": "Invalid credentials"}, 401

    token = generate_jwt({"id": user.id, "email": user.email, "role": user.role})
    return {
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }, 200