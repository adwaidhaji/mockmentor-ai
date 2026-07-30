from google import genai
from config import Config


client = genai.Client(api_key=Config.GEMINI_API_KEY)


def generate_response(prompt):
    """
    Sends a prompt to Gemini and returns the AI response.
    """

    response = client.models.generate_content(
        model="gemini-2.5-flash-lite",
        contents=prompt
    )

    return response.text