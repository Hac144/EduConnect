from flask import Blueprint, request, jsonify
from bson import ObjectId
from backend.db import items_collection

items_bp = Blueprint("items_bp", __name__)

# --- POST route ---
@items_bp.route("/api/items", methods=["POST"])
def add_item():
    data = request.get_json()
    result = items_collection.insert_one({
        "name": data["name"],
        "type": data["type"]
    })
    return jsonify({
        "message": "Item added",
        "item": {
            "_id": str(result.inserted_id),
            "name": data["name"],
            "type": data["type"]
        }
    })

# --- GET route ---
@items_bp.route("/api/items", methods=["GET"])
def get_items():
    items = list(items_collection.find())
    for item in items:
        item["_id"] = str(item["_id"])
    return jsonify(items)

# --- DELETE route ---
@items_bp.route("/api/items/<id>", methods=["DELETE"])
def delete_item(id):
    result = items_collection.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 1:
        return jsonify({"message": "Item deleted"})
    else:
        return jsonify({"message": "Item not found"}), 404

# --- UPDATE route ---
@items_bp.route("/api/items/<id>", methods=["PUT"])
def update_item(id):
    data = request.get_json()
    update_data = {}
    if "name" in data: update_data["name"] = data["name"]
    if "type" in data: update_data["type"] = data["type"]
    if "price" in data: update_data["price"] = data["price"]
    if "location" in data: update_data["location"] = data["location"]

    result = items_collection.update_one({"_id": ObjectId(id)}, {"$set": update_data})
    if result.matched_count == 0:
        return jsonify({"message": "Item not found"}), 404
    return jsonify({"message": "Item updated", "updated_fields": update_data})

# --- SEARCH route ---
@items_bp.route("/api/items/search", methods=["GET"])
def search_items():
    query = request.args.get("q", "")
    results = list(items_collection.find({
        "$or": [
            {"name": {"$regex": query, "$options": "i"}},
            {"type": {"$regex": query, "$options": "i"}},
            {"location": {"$regex": query, "$options": "i"}}
        ]
    }))
    for item in results:
        item["_id"] = str(item["_id"])
    return jsonify(results)
