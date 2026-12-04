from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import timedelta

app = Flask(__name__)
CORS(app)

app.config['JWT_SECRET_KEY'] = 'your-super-secret-key-change-in-production'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
jwt = JWTManager(app)

# ===== DATABASE =====
users = [
    {"id": 1, "username": "admin", "password": generate_password_hash("admin123"),
     "email": "admin@school.com", "role": "Admin", "phone": "1234567890",
     "status": "Active", "address": "Main Campus"}
]
classes = [
    {"id": 1, "name": "Class 10", "section": "A", "capacity": 40, "teacher": "Mr. Ahmed", "campus": "Main Campus"}
]
subjects = [
    {"id": 1, "name": "Mathematics", "code": "MATH101", "teacher": "Mr. Ahmed", "class": "Class 10", "credits": 4}
]
campuses = [
    {"id": 1, "name": "Main Campus", "location": "Lahore", "address": "123 Main St",
     "phone": "042-1234567", "email": "main@school.com", "principal": "Dr. Ali"}
]

def next_id(rows):
    return max([r["id"] for r in rows], default=0) + 1

# ===== AUTH =====
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    user = next((u for u in users if u["username"] == data.get("username")), None)
    if user and check_password_hash(user["password"], data.get("password", "")):
        token = create_access_token(identity=str(user["id"]),
                                    additional_claims={"role": user["role"], "username": user["username"]})
        return jsonify({"token": token,
                        "user": {"id": user["id"], "username": user["username"],
                                 "role": user["role"], "email": user["email"]}}), 200
    return jsonify({"message": "Invalid credentials"}), 401

@app.route("/api/me", methods=["GET"])
@jwt_required()
def get_current_user():
    uid = int(get_jwt_identity())
    user = next((u for u in users if u["id"] == uid), None)
    if user:
        return jsonify({"id": user["id"], "username": user["username"],
                        "role": user["role"], "email": user["email"]}), 200
    return jsonify({"message": "User not found"}), 404

# ===== USERS (full CRUD) =====
@app.route("/api/users", methods=["GET"])
@jwt_required()
def get_users():
    return jsonify([{k: v for k, v in u.items() if k != "password"} for u in users])

@app.route("/api/users", methods=["POST"])
@jwt_required()
def create_user():
    data = request.json
    if not data.get("username") or not data.get("password"):
        return jsonify({"message": "username and password are required"}), 400
    data["id"] = next_id(users)
    data["password"] = generate_password_hash(data["password"])   # hash before storing
    users.append(data)
    return jsonify({k: v for k, v in data.items() if k != "password"}), 201

@app.route("/api/users/<int:id>", methods=["PUT"])
@jwt_required()
def update_user(id):
    data = request.json
    for u in users:
        if u["id"] == id:
            if data.get("password"):
                data["password"] = generate_password_hash(data["password"])
            else:
                data.pop("password", None)
            u.update(data)
            return jsonify({k: v for k, v in u.items() if k != "password"}), 200
    return jsonify({"message": "Not found"}), 404

@app.route("/api/users/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_user(id):
    global users
    users = [u for u in users if u["id"] != id]
    return jsonify({"message": "Deleted"}), 200

# ===== CLASSES =====
@app.route("/api/classes", methods=["GET"])
@jwt_required()
def get_classes():
    return jsonify(classes)

@app.route("/api/classes", methods=["POST"])
@jwt_required()
def create_class():
    data = request.json
    data["id"] = next_id(classes)
    classes.append(data)
    return jsonify(data), 201

@app.route("/api/classes/<int:id>", methods=["PUT"])
@jwt_required()
def update_class(id):
    data = request.json
    for c in classes:
        if c["id"] == id:
            c.update(data); return jsonify(c), 200
    return jsonify({"message": "Not found"}), 404

@app.route("/api/classes/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_class(id):
    global classes
    classes = [c for c in classes if c["id"] != id]
    return jsonify({"message": "Deleted"}), 200

# ===== SUBJECTS =====
@app.route("/api/subjects", methods=["GET"])
@jwt_required()
def get_subjects():
    return jsonify(subjects)

@app.route("/api/subjects", methods=["POST"])
@jwt_required()
def create_subject():
    data = request.json
    data["id"] = next_id(subjects)
    subjects.append(data)
    return jsonify(data), 201

@app.route("/api/subjects/<int:id>", methods=["PUT"])
@jwt_required()
def update_subject(id):
    data = request.json
    for s in subjects:
        if s["id"] == id:
            s.update(data); return jsonify(s), 200
    return jsonify({"message": "Not found"}), 404

@app.route("/api/subjects/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_subject(id):
    global subjects
    subjects = [s for s in subjects if s["id"] != id]
    return jsonify({"message": "Deleted"}), 200

# ===== CAMPUSES =====
@app.route("/api/campuses", methods=["GET"])
@jwt_required()
def get_campuses():
    return jsonify(campuses)

@app.route("/api/campuses", methods=["POST"])
@jwt_required()
def create_campus():
    data = request.json
    data["id"] = next_id(campuses)
    campuses.append(data)
    return jsonify(data), 201

@app.route("/api/campuses/<int:id>", methods=["PUT"])
@jwt_required()
def update_campus(id):
    data = request.json
    for c in campuses:
        if c["id"] == id:
            c.update(data); return jsonify(c), 200
    return jsonify({"message": "Not found"}), 404

@app.route("/api/campuses/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_campus(id):
    global campuses
    campuses = [c for c in campuses if c["id"] != id]
    return jsonify({"message": "Deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)