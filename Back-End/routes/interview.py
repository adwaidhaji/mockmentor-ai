from flask import Blueprint, request, jsonify
from services.gemini_service import generate_response

interview_bp = Blueprint("interview", __name__)


@interview_bp.route("/generate", methods=["POST"])
def generate_interview():

    data = request.get_json()

    prompt = data.get("prompt")

    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400

    try:
        result = generate_response(prompt)

        return jsonify({
            "success": True,
            "response": result
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500