from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from connection import get_connection  
import os

router = APIRouter(prefix="/musiques")

@router.get("/telecharger/{id_musique}")
async def telecharger_musique(id_musique: int):
    connexion = None
    try:
        connexion = get_connection()
        curseur = connexion.cursor()
        curseur.execute("SELECT chemin_mp3, titre FROM musiques WHERE id_musique = ?", (id_musique,))
        resultat = curseur.fetchone()

        if not resultat:
            raise HTTPException(status_code=404, detail="Musique introuvable")

        chemin_mp3, titre = resultat

        if not os.path.exists(chemin_mp3):
            raise HTTPException(status_code=404, detail=f"Musique introuvable: {chemin_mp3}")

        return FileResponse(
            path=chemin_mp3,
            media_type="audio/mpeg",
            filename=f"{titre}.mp3" 
            )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Serveur kaput: {e}")
    
    finally:
        if connexion:
            connexion.close()
