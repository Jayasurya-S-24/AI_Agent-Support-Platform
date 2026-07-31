from flask import Flask
from flask_cors import CORS
from config import Config
from database.db import init_db
from routes.auth_routes import auth_bp
from routes.admin_routes import admin_bp
from routes.ticket_routes import ticket_bp
from routes.analytics_routes import analytics_bp
from routes.chatbot_routes import chatbot_bp
from routes.ai_routes import ai_bp
from routes.integration_routes import integration_bp
from routes.email_routes import email_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app)

    init_db(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(admin_bp, url_prefix="/api/admin")
    app.register_blueprint(ticket_bp, url_prefix="/api/tickets")
    app.register_blueprint(analytics_bp, url_prefix="/api/analytics")
    app.register_blueprint(chatbot_bp, url_prefix="/api/chatbot")
    app.register_blueprint(ai_bp, url_prefix="/api/ai")
    app.register_blueprint(integration_bp, url_prefix="/api/integrations")
    app.register_blueprint(email_bp, url_prefix="/api/email")

    @app.get("/")
    def index():
        return {"status": "ok", "message": "AI Agent Support Platform API is running"}

    @app.get("/health")
    def health():
        return {"status": "ok", "message": "Backend running"}

    return app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)