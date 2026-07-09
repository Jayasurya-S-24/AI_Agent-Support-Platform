from models.ticket_model import Ticket

def detect_duplicate(description):
    tickets = Ticket.query.all()
    description = description.lower()

    for ticket in tickets:
        if ticket.description and ticket.description.lower()[:50] in description:
            return 0.82, ticket.id

    return 0.10, None