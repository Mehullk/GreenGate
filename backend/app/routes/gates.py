from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from datetime import datetime

from app.db.session import get_db
from app.core.auth import get_current_user

router = APIRouter()

# -----------------------------
# GET ALL GATES (REAL DB)
# -----------------------------
@router.get("/gates")
def list_gates(db: Session = Depends(get_db)):
    gates = db.execute(
        text("""
            SELECT gate_id, type, co2, points
            FROM gates
        """)
    ).mappings().all()

    return gates


# -----------------------------
# CREATE GATE LOG (REAL DB)
# -----------------------------
@router.post("/gate-logs")
def create_gate_log(
    gate_id: int,
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    gate = db.execute(
        text("""
            SELECT gate_id, type, co2, points
            FROM gates
            WHERE gate_id = :gate_id
        """),
        {"gate_id": gate_id}
    ).fetchone()

    if not gate:
        raise HTTPException(status_code=404, detail="Gate not found")

    # 1️⃣ Insert gate log
    db.execute(
        text("""
            INSERT INTO gate_logs (user_id, gate_id, timestamp, verification_status)
            VALUES (:user_id, :gate_id, :timestamp, 'VERIFIED')
        """),
        {
            "user_id": user_id,
            "gate_id": gate_id,
            "timestamp": datetime.now()
        }
    )

    # 2️⃣ Update wallet
    db.execute(
        text("""
            INSERT INTO carbon_wallet (user_id, points, co2_saved)
            VALUES (:user_id, :points, :co2)
            ON DUPLICATE KEY UPDATE
                points = points + :points,
                co2_saved = co2_saved + :co2
        """),
        {
            "user_id": user_id,
            "points": gate.points,
            "co2": gate.co2
        }
    )

    db.commit()

    return {
        "gate_type": gate.type,
        "points_earned": gate.points,
        "co2_saved": gate.co2
    }


# -----------------------------
# GET USER WALLET (REAL DB)
# -----------------------------
@router.get("/wallet")
def get_wallet(
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    wallet = db.execute(
        text("""
            SELECT points, co2_saved
            FROM carbon_wallet
            WHERE user_id = :user_id
        """),
        {"user_id": user_id}
    ).fetchone()

    if not wallet:
        return {"points": 0, "co2_saved": 0}

    return wallet
