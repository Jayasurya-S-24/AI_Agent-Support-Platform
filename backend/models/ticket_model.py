from database.db import db
from datetime import datetime

class Ticket(db.Model):
    __tablename__ = "tickets"

    id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.Integer, nullable=True)
    customer_email = db.Column(db.String(120), nullable=False)
    subject = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=False)
    source_channel = db.Column(db.String(50), nullable=False)
    category = db.Column(db.String(100))
    priority = db.Column(db.String(20), default="LOW")
    status = db.Column(db.String(30), default="OPEN")
    assigned_team = db.Column(db.String(50))
    jira_key = db.Column(db.String(50))
    mail_status = db.Column(db.String(30), default="PENDING")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)