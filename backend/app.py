from flask import Flask, request, jsonify
from flask_cors import CORS
from jose import jwt
import requests
from functools import wraps

app = Flask(__name__)
CORS(app)

AUTH0_DOMAIN = 'your-auth0-domain.auth0.com'
API_IDENTIFIER = 'your-api-identifier'
ALGORITHMS = ["RS256"]

def get_rsa_key(token):
    # Get the public key from Auth0
    jwks_url = f'https://{AUTH0_DOMAIN}/.well-known/jwks.json'
    response = requests.get(jwks_url)
    jwks = response.json()
    header = jwt.get_unverified_header(token)
    rsa_key = {}
    for key in jwks["keys"]:
        if key["kid"] == header["kid"]:
            rsa_key = {
                "kty": key["kty"],
                "kid": key["kid"],
                "use": key["use"],
                "n": key["n"],
                "e": key["e"]
            }
    return rsa_key

def requires_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth = request.headers.get('Authorization', None)
        if not auth:
            return jsonify({'message': 'Authorization header is expected'}), 401

        parts = auth.split()
        if parts[0].lower() != 'bearer':
            return jsonify({'message': 'Authorization header must start with Bearer'}), 401
        elif len(parts) == 1:
            return jsonify({'message': 'Token not found'}), 401
        elif len(parts) > 2:
            return jsonify({'message': 'Authorization header must be Bearer token'}), 401

        token = parts[1]
        try:
            rsa_key = get_rsa_key(token)
            payload = jwt.decode(
                token,
                rsa_key,
                algorithms=ALGORITHMS,
                audience=API_IDENTIFIER,
                issuer=f"https://{AUTH0_DOMAIN}/"
            )
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token is expired'}), 401
        except jwt.MalformedPayloadError:
            return jsonify({'message': 'Token is malformed'}), 401
        except Exception as e:
            return jsonify({'message': str(e)}), 401

        request.user = payload
        return f(*args, **kwargs)
    return decorated

@app.route('/api/protected', methods=['GET'])
@requires_auth
def protected():
    return jsonify({'message': f'Hello, {request.user["sub"]}! This is a protected endpoint.'})

@app.route('/api/public', methods=['GET'])
def public():
    return jsonify({'message': 'This is a public endpoint.'})

if __name__ == '__main__':
    app.run(debug=True)