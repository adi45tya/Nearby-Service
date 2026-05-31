from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Nearby Services Finder API"}