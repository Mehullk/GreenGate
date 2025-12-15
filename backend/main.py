from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import text

from app.routes import auth, gates
from app.db.session import get_db

# 1️⃣ CREATE APP
app = FastAPI(title="GreenGate Backend")

# 2️⃣ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3️⃣ ROOT
@app.get("/")
def root():
    return {"status": "GreenGate Backend Running"}

# 4️⃣ DB TEST
@app.get("/api/db-test")
def db_test(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"db_connected": True}

# 5️⃣ ROUTERS (ONLY PLACE WHERE /api EXISTS)
app.include_router(auth.router, prefix="/api")
app.include_router(gates.router, prefix="/api")
