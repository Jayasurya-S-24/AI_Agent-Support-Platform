from nlp.classifier import classify_issue
from nlp.priority_predictor import predict_priority
from nlp.summarizer import summarize_ticket

def analyze_ticket(subject, description):
    text = f"{subject} {description}"

    category, confidence = classify_issue(text)
    priority = predict_priority(text, category)
    summary, suggested_reply = summarize_ticket(subject, description, category, priority)

    assigned_team = "EMAIL_TEAM" if priority == "MEDIUM" else "CALL_TEAM"

    return {
        "category": category,
        "confidence_score": confidence,
        "priority": priority,
        "summary": summary,
        "suggested_reply": suggested_reply,
        "assigned_team": assigned_team
    }