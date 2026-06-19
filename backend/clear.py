from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["educonnect"]

# DELETE ALL POSTS (THIS FIXES YOUR PROBLEM)
db.items.delete_many({})

print(" All marketplace posts deleted successfully")