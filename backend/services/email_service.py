def prepare_email_payload(ticket, ai_result):
    return {
        "to": "support-team@example.com",
        "subject": f"Ticket Created: {ticket.subject}",
        "body": f"Summary: {ai_result.summary}\nSuggested Reply: {ai_result.suggested_reply}"
    }