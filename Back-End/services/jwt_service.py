from flask_jwt_extended import create_access_token


def generate_token(email):
    """
    Generate a JWT access token.
    """
    access_token = create_access_token(identity=email)
    return access_token