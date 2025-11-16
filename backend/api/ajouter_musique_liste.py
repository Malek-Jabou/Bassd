from fastapi import HTTPException
from fastapi import APIRouter
from connection import get_connection  
import sqlite3

router = APIRouter()

@router.post("/ajouter_musique_liste/{id_liste}/musique/{id_musique}")
async def ajout_musique_liste(id_liste: int, id_musique: int):
    connexion = None
    
    try:
        connexion = get_connection()
        cursor = connexion .cursor()
        cursor.execute("""
            INSERT INTO listes_musiques (id_liste_lecture, id_musique)
            VALUES (?, ?)
        """, (id_liste, id_musique))
        connexion .commit()
        return {"ok": True, "message": "Musique ajoutée à la liste"}
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    
    finally:
        if connexion :
            connexion .close()
