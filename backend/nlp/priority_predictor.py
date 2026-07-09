def predict_priority(text, category):
    text = text.lower()

    if any(k in text for k in ["urgent", "fraud", "legal", "scam", "angry"]):
        return "CRITICAL"
    if category in ["PAYMENT", "DELIVERY", "PRODUCT_ISSUE"]:
        return "HIGH"
    if category == "REFUND":
        return "MEDIUM"
    return "LOW"