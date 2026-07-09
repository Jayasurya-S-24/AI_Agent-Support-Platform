from database.db import db
from models.ticket_model import Ticket
from models.ai_result_model import AIResult
from utils.validators import validate_ticket
from services.ai_service import analyze_ticket
from services.jira_service import create_jira_ticket

def create_ticket(data, actor_id=None):
    if not validate_ticket(data):
        return {"error": "Missing required fields"}, 400

    ai = analyze_ticket(data["subject"], data["description"])

    ticket = Ticket(
        customer_id=data.get("customer_id"),
        customer_email=data["customer_email"],
        subject=data["subject"],
        description=data["description"],
        source_channel=data["source_channel"],
        category=ai["category"],
        priority=ai["priority"],
        assigned_team=ai["assigned_team"],
        status="OPEN",
        mail_status="PENDING" if ai["priority"] == "MEDIUM" else "NOT_REQUIRED"
    )

    db.session.add(ticket)
    db.session.commit()

    ai_result = AIResult(
        ticket_id=ticket.id,
        predicted_category=ai["category"],
        predicted_priority=ai["priority"],
        confidence_score=ai["confidence_score"],
        summary=ai["summary"],
        suggested_reply=ai["suggested_reply"]
    )

    db.session.add(ai_result)

    jira_response, status_code = create_jira_ticket(ticket)
    if status_code in [200, 201]:
        ticket.jira_key = jira_response.get("key")

    db.session.commit()

    return {
        "ticket_id": ticket.id,
        "customer_email": ticket.customer_email,
        "subject": ticket.subject,
        "priority": ticket.priority,
        "assigned_team": ticket.assigned_team,
        "mail_status": ticket.mail_status,
        "jira_key": ticket.jira_key
    }, 201