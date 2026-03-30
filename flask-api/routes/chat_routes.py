from flask import Blueprint, jsonify, request
from models.user import User
from services.chat_service import get_chat_response

chat_bp = Blueprint("chat", __name__)

# In-memory conversation history — per session
conversation_history = []


@chat_bp.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()

    if not data or "message" not in data:
        return jsonify({"error": "message is required"}), 400

    user_message = data["message"]

    # Add user message to conversation history
    conversation_history.append({"role": "user", "content": user_message})

    # Build full message list with system prompt
    messages = [
        {"role": "system", "content": "You are a helpful assistant."}
    ] + conversation_history

    # Get response from Groq
    reply = get_chat_response(messages)

    # Add AI response to history
    conversation_history.append({"role": "assistant", "content": reply})

    return jsonify({"reply": reply, "history_length": len(conversation_history)})


@chat_bp.route("/chat/reset", methods=["POST"])
def reset_chat():
    conversation_history.clear()
    return jsonify({"message": "Conversation reset!"})
