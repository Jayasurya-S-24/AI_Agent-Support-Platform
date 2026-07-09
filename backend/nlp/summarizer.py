def summarize_ticket(subject, description, category, priority):
    summary = f"{category} complaint with {priority} priority for issue: {subject}."
    draft_reply = (
        f"Hello, your complaint about '{subject}' has been received. "
        f"Our support team has marked it as {priority.lower()} priority and will contact you soon."
    )
    return summary, draft_reply