from flask import Flask, request, jsonify
from flask_cors import CORS

from werkzeug.security import check_password_hash

from database import create_database, get_user

app = Flask(__name__)

CORS(app)

# Create database and sample users
create_database()


@app.route("/api/login", methods=["POST"])
def login():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Invalid JSON request"
        }), 400

    username = data.get("username", "").strip()
    password = data.get("password", "")

    if not username or not password:
        return jsonify({
            "success": False,
            "message": "Username and password are required"
        }), 400

    # Search for user in database
    user = get_user(username)

    if user is None:
        return jsonify({
            "success": False,
            "message": "Invalid username or password"
        }), 401

    # Verify entered password against stored hash
    password_is_valid = check_password_hash(
        user["PasswordHash"],
        password
    )

    if password_is_valid:

        return jsonify({
            "success": True,
            "message": "Login successful"
        }), 200

    else:

        return jsonify({
            "success": False,
            "message": "Invalid username or password"
        }), 401


if __name__ == "__main__":
    app.run(debug=True)