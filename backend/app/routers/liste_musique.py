from fastapi import APIRouter, HTTPException, Request

from app.services import musique as m
from app.services import liste_lecture as ll

router = APIRouter(prefix="/liste")

@router.get("/exemple/")
def obtenir_liste_exemple(request: Request):
    connexion = None
    try:
        connexion = request.app.state.db
        curseur = connexion.cursor()
        curseur.execute("SELECT * from musiques LIMIT 3;")
        resultats = curseur.fetchall()
        musiques = [
            m.Musique(
                id=musique[0],
                id_artiste=musique[1],
                titre=musique[2],
                duree=musique[3],
                date_publication=musique[4],
                paroles=musique[5],
                chemin=musique[6],
            )
            for musique in resultats
        ]
        liste = ll.ListeLecture(musiques)
        return {"ok": True, "liste": liste.convertir_vers_dictionnaire()}
    
    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
