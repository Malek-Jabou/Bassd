from fastapi import APIRouter
from pydantic import BaseModel
import sqlite3
from backend.connection import get_connection 

router = APIRouter(
    prefix="/modification_profil" 
)


class ProfileUpdate(BaseModel):
    nom: str | None = None
    courriel: str | None = None
    mot_de_passe: str | None = None
    bio: str | None = None

@router.patch("/profile/{user_id}")
def update_profile(user_id: int, updates: ProfileUpdate):
    conn = get_connection()
    cur = conn.cursor()

    conn.close()