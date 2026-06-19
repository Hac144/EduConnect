from pymongo import MongoClient
from backend.config import MONGO_URI, DB_NAME

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

items_collection = db["items"]