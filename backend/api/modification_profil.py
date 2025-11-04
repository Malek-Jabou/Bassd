from fastapi import APIRouter, Request
import sqlite3
import bcrypt
from connection import get_connection

router = APIRouter(
    prefix="/modification_profil"
)



@router.patch("/")
async def modification_profil(request: Request):
    user_id = request.cookies.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")
   
    data = await request.json()
    nom = data.get("nom")
    courriel = data.get("courriel")
    mot_de_passe = data.get("mot_de_passe")
    bio = data.get("bio")

    # Hash mot de passe
    mot_de_passe_hache = bcrypt.hashpw(mot_de_passe.encode("utf-8"), bcrypt.gensalt(12)).decode("utf-8")

    connexion = None
    try:
        connexion = get_connection()
        cursor = connexion.cursor()

        # si user n'existe pas no no
        cursor.execute("SELECT * FROM utilisateurs WHERE id_utilisateur = ?", (user_id,))
        if not cursor.fetchone():
            return {"ok": False, "message": "Utilisateur introuvable."}

        # utilisateurs
        cursor.execute("""
            UPDATE utilisateurs
            SET nom_utilisateur = ?, adresse_courriel = ?, mot_passe = ?
            WHERE id_utilisateur = ?
        """, (nom, courriel, mot_de_passe_hache, user_id))

        # profil
        if bio is not None:
            cursor.execute("""
                UPDATE profils
                SET biographie = ?
                WHERE id_utilisateur = ?
            """, (bio, user_id))

        connexion.commit()
        return {"ok": True, "message": "Succès."}

    except Exception as e:
        return {"ok": False, "message": f"modification... aie aie aie: {e}"}

    finally:
        if connexion:
            connexion.close()