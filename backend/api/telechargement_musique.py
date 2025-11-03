from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from backend.connection import get_connection  

router = APIRouter(
    prefix="/musiques"
)

@router.get("/telecharger/{id_musique}")
async def telecharger_musique(id_musique: int):
    connexion= None
    try:
        connexion= get_connection()
        curseur = connexion.curseur()
        curseur.execute("SELECT chemin_mp3, titre FROM musiques WHERE id_musique = ?", (id_musique,))
        resultat = curseur.fetchone()

        if not resultat:
            raise HTTPException(status_code=404, detail="Musique introuvable")

        chemin_mp3, titre = resultat

        return FileResponse(
            path=chemin_mp3,
            media_type="audio/mpeg",
            filename="{titre}.mp3"
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail="Erreur serveur: {e}")
    finally:
        if connexion:
            connexion.close()
