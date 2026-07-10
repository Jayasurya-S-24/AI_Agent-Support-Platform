from google import genai
from flask import current_app

def chatbot_reply(user_message):
    try:
        client = genai.Client(
            api_key=current_app.config["GEMINI_API_KEY"]
        )

        prompt = f"""
You are an AI customer support assistant for an e-commerce platform.

Rules:
- Be polite and professional.
- Keep responses under 100 words.
- If the user asks about refunds, deliveries, returns, payments,
  accounts, or orders, provide helpful guidance.
- If the issue requires human support, ask for the Order ID.
- Do not invent order details or ticket status.

Customer Message:
{user_message}
"""

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return {
            "reply": response.text.strip()
        }

    except Exception as e:
        return {
            "reply": "Sorry, I'm unable to respond right now.",
            "error": str(e)
        }