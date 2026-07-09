from models.ticket_model import Ticket

def get_dashboard_metrics():
    tickets = Ticket.query.all()

    total = len(tickets)
    open_count = len([t for t in tickets if t.status == "OPEN"])
    resolved_count = len([t for t in tickets if t.status == "RESOLVED"])
    critical_count = len([t for t in tickets if t.priority == "CRITICAL"])

    return {
        "total_tickets": total,
        "open_tickets": open_count,
        "resolved_tickets": resolved_count,
        "critical_tickets": critical_count
    }