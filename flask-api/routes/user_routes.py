from flask import Blueprint, jsonify, request
from services.user_service import get_all_users, get_user_by_id, create_user

user_bp = Blueprint("users", __name__)


@user_bp.route("/users", methods=["GET"])
def get_users():
    return jsonify(get_all_users())


@user_bp.route("/users/<int:id>", methods=["GET"])
def get_user(id):
    user = get_user_by_id(id)
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user)


@user_bp.route("/users", methods=["POST"])
def add_user():
    data = request.get_json()
    if not data or "name" not in data or "age" not in data:
        return jsonify({"error": "name and age are required"}), 400
    return jsonify(create_user(data)), 201
