from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
import hashlib

from app.db.session import get_db
from app.core.auth import create_access_token
from app.models.schemas import LoginRequest, TokenResponse

router = APIRouter(tags=["Auth"]) 


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    password_hash = hashlib.sha256(data.password.encode()).hexdigest()

    query = text("""
        SELECT user_id, role, password_hash
        FROM users
        WHERE email = :email
          AND is_active = 1
        LIMIT 1
    """)

    user = db.execute(query, {"email": data.email}).fetchone()

    if not user or user.password_hash != password_hash:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(user.user_id)

    return {
        "access_token": token,
        "role": user.role
    }
