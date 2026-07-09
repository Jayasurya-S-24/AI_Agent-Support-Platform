import requests
from flask import current_app

def trigger_n8n_email_workflow(ticket):
    webhook_url = current_app.config["N8N_EMAIL_WEBHOOK_URL"]

    payload = {
        "ticket_id": ticket.id,
        "customer_email": ticket.customer_email,
        "subject": ticket.subject,
        "priority": ticket.priority,
        "assigned_team": ticket.assigned_team
    }

    response = requests.post(webhook_url, json=payload, timeout=15)
    return response.json(), response.status_code