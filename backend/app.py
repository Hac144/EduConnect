from flask import Flask, request, jsonify
from flask_cors import CORS
import jwt
from pymongo import MongoClient
from bson import ObjectId

app = Flask(__name__)
CORS(app)

SECRET_KEY = "educonnect123"

client = MongoClient("mongodb://localhost:27017/")
db = client["educonnect"]

users = db.users
items = db.items


# ---------------- LOGIN ----------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json

    username = data["username"]
    password = data["password"]

    user = users.find_one({"username": username})

    if not user:
        users.insert_one({"username": username, "password": password})

    token = jwt.encode({"user": username}, SECRET_KEY, algorithm="HS256")

    return jsonify({"token": token})


# ---------------- GET ITEMS ----------------
@app.route("/api/items", methods=["GET"])
def get_items():
    data = list(items.find({}))

    for d in data:
        d["_id"] = str(d["_id"])

    return jsonify(data)


# ---------------- ADD ITEM ----------------
@app.route("/api/items", methods=["POST"])
def add_item():
    token = request.headers.get("Authorization")
    decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])

    data = request.json

    items.insert_one({
        "name": data["name"],
        "type": data["type"],
        "description": data["description"],
        "user": decoded["user"]
    })

    return jsonify({"msg": "added"})


# ---------------- DELETE BY ID (MAIN FIX) ----------------
@app.route("/api/items/<id>", methods=["DELETE"])
def delete_item(id):
    token = request.headers.get("Authorization")
    decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])

    item = items.find_one({"_id": ObjectId(id)})

    if not item:
        return jsonify({"msg": "not found"}), 404

    if item["user"] != decoded["user"]:
        return jsonify({"msg": "not allowed"}), 403

    items.delete_one({"_id": ObjectId(id)})

    return jsonify({"msg": "deleted"})


# ---------------- DELETE BY NAME (YOUR REQUEST FIX) ----------------
@app.route("/api/delete/<name>", methods=["GET"])
def delete_by_name(name):
    result = items.delete_many({"name": name})
    return jsonify({"msg": f"deleted {result.deleted_count} items"})


if __name__ == "__main__":
    app.run(debug=True)