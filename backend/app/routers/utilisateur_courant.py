from fastapi import APIRouter, Request, HTTPException
import sqlite3

router = APIRouter(prefix="/utilisateur_courant")

@router.get("/")
async def utilisateur_courant(request: Request):
    user_id = request.cookies.get("user_id")

    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    conn = request.app.state.bd
    cursor = conn.cursor()

    try:
        cursor.execute("""
            SELECT u.nom_utilisateur, u.adresse_courriel, p.biographie, p.pays
            FROM utilisateurs u
            JOIN profils p ON u.id_utilisateur = p.id_utilisateur
            WHERE u.id_utilisateur = ?
        """, (user_id,))
        utilisateur = cursor.fetchone()
        if not utilisateur:
            raise HTTPException(status_code=404, detail="Utilisateur introuvable")

        return {
            "nom_utilisateur": utilisateur[0],
            "courriel": utilisateur[1],
            "bio": utilisateur[2] or "",
            "pays": utilisateur[3] or ""
        }
    
    except sqlite3.Error:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
        
