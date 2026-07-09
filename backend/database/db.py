from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

def init_db(app):
    db.init_app(app)
    with app.app_context():
        from models.user_model import User
        from models.ticket_model import Ticket
        from models.ticket_message_model import TicketMessage
        from models.ai_result_model import AIResult
        from models.audit_log_model import AuditLog
        db.create_all()