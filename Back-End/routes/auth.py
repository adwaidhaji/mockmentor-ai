from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)
import bcrypt
from services.jwt_service import generate_token

# Create Blueprint
auth_bp = Blueprint("auth", __name__)

# Temporary in-memory user storage
# (Replace with MySQL in a later phase)
users = {}


# ----------------------------
# Register User
# ----------------------------
@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({
            "error": "Username, email and password are required."
        }), 400

    if email in users:
        return jsonify({
            "error": "User already exists."
        }), 409

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    )

    users[email] = {
        "username": username,
        "password": hashed_password
    }

    return jsonify({
        "message": "User registered successfully."
    }), 201


# ----------------------------
# Login User
# ----------------------------
@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    email = data.get("email")
    password = data.get("password")

    if email not in users:
        return jsonify({
            "error": "Invalid email or password."
        }), 401

    stored_password = users[email]["password"]

    if not bcrypt.checkpw(
        password.encode("utf-8"),
        stored_password
    ):
        return jsonify({
            "error": "Invalid email or password."
        }), 401

    access_token = generate_token(email)

    return jsonify({
        "message": "Login successful.",
        "access_token": access_token
    }), 200


# ----------------------------
# Protected Route
# ----------------------------
@auth_bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():

    current_user = get_jwt_identity()

    return jsonify({
        "message": "Protected Route",
        "logged_in_as": current_user
    }), 200