def chatbot_reply(user_message):
    text = user_message.lower()
    if "refund" in text:
        return {"reply": "Please share your order ID. Refund issues will be reviewed by the support team."}
    if "delivery" in text:
        return {"reply": "Delivery-related complaints are being checked. Please provide tracking details."}
    return {"reply": "Your message has been received. A support agent will assist you shortly."}