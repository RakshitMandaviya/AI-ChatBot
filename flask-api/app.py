from flask import Flask
from flask_cors import CORS
from routes.user_routes import user_bp
from routes.chat_routes import chat_bp

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

app.register_blueprint(user_bp)
app.register_blueprint(chat_bp)

if __name__ == "__main__":
    app.run(debug=True)
