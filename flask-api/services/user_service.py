from models.user import User

users = [
    User(id=1, name="Alice", age=30),
    User(id=2, name="Bob", age=25),
]


# Get all users - GET
def get_all_users():
    return [user.to_dict() for user in users]


# Get user by ID - GET
def get_user_by_id(id: int):
    user = next((u for u in users if u.id == id), None)
    return user.to_dict() if user else None


# Create a new user - POST
def create_user(data: dict):
    new_user = User(id=len(users) + 1, name=data["name"], age=data["age"])

    users.append(new_user)
    return new_user.to_dict()
