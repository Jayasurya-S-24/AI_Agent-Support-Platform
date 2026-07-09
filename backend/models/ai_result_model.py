from database.db import db
from datetime import datetime

class AIResult(db.Model):
    __tablename__ = "ai_results"

    id = db.Column(db.Integer, primary_key=True)
    ticket_id = db.Column(db.Integer, nullable=False)
    predicted_category = db.Column(db.String(100))
    predicted_priority = db.Column(db.String(20))
    confidence_score = db.Column(db.Float)
    duplicate_score = db.Column(db.Float)
    summary = db.Column(db.Text)
    suggested_reply = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)