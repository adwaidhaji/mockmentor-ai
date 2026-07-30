from flask import Flask, jsonify
from flask_jwt_extended import JWTManager
from config import Config

# Import Routes
from routes.auth import auth_bp
from routes.interview import interview_bp

# Create Flask App
app = Flask(__name__)

# Load Configuration
app.config.from_object(Config)

# Initialize JWT
jwt = JWTManager(app)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(interview_bp, url_prefix="/api/interview")

# ----------------------------
# Home Route
# ----------------------------
@app.route("/")
def home():
    return jsonify({
        "project": "MockMentor AI Backend",
        "version": "1.0.0",
        "status": "Running Successfully"
    })


# ----------------------------
# Health Check
# ----------------------------
@app.route("/health")
def health():
    return jsonify({
        "status": "OK",
        "message": "Backend is working."
    })


# ----------------------------
# Run Application
# ----------------------------
if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )