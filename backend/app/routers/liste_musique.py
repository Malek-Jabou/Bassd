from fastapi import APIRouter, HTTPException

from connection import get_connection

from modules import musique as m
from modules import liste_lecture as ll

router = APIRouter(prefix="/liste")

@router.get("/exemple/")
def obtenir_liste_exemple():
    connexion = None
    try:
        connexion = get_connection()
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
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if connexion:
            connexion.close()
