from fastapi import FastAPI
from datetime import datetime

app = FastAPI(title="GreenGate Backend")

@app.get("/")
def root():
    return {
        "status": "ok",
        "service": "GreenGate Backend",
        "time": datetime.now()
    }

@app.get("/health")
def health():
    return {"health": "healthy"}
