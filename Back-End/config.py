import os
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

class Config:
    # Flask Secret Key
    SECRET_KEY = os.getenv(
        "SECRET_KEY",
        "mockmentor-secret-key"
    )

    # JWT Secret Key
    JWT_SECRET_KEY = os.getenv(
        "JWT_SECRET_KEY",
        "mockmentor-jwt-secret"
    )

    # Google Gemini API Key
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")