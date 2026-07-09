def classify_issue(text):
    text = text.lower()

    if any(k in text for k in ["refund", "refund not received", "money back"]):
        return "REFUND", 0.92
    if any(k in text for k in ["delivery late", "not delivered", "shipment delayed"]):
        return "DELIVERY", 0.89
    if any(k in text for k in ["wrong product", "damaged", "broken item"]):
        return "PRODUCT_ISSUE", 0.88
    if any(k in text for k in ["payment failed", "charged twice", "transaction failed"]):
        return "PAYMENT", 0.94
    return "GENERAL", 0.70