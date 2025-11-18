from fastapi import APIRouter, HTTPException, Request

from app.services import musique as m
from app.services import liste_lecture as ll

router = APIRouter(prefix="/liste")

@router.get("/obtenir_metadonnees/")
def obtenir_metadonnees(request: Request):
    user_id = request.cookies.get("user_id")

    if not user_id:
        return None
    
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("""SELECT id_liste_lecture, nom_liste, chemin_image 
                        FROM listes_lecture WHERE id_utilisateur = ?""", (user_id,))
        resultats = curseur.fetchall()
        metadonnees = [
        ll.ListeLecture(
            id_liste=id_liste,
            nom_liste=nom_liste,
            chemin_image=chemin_image
        )
        for id_liste, nom_liste, chemin_image in resultats
        ]

        dictionnaire_metadonnees = [liste.convertir_vers_dictionnaire() for liste in metadonnees]

        return dictionnaire_metadonnees
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")



@router.get("/{id_liste}/obtenir_liste/")
def obtenir_liste_complete(id_liste: int, request: Request):
    user_id = request.cookies.get("user_id")

    if not user_id:
        return None

    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("""SELECT nom_liste, description_liste, chemin_image 
                        FROM listes_lecture WHERE id_utilisateur = ? AND id_liste_lecture = ?""",
                        (user_id, id_liste,))
        resultat = curseur.fetchone()

        if not resultat:
            return None
        
        nom_liste = resultat[0]
        description_liste = resultat[1]
        chemin_image = resultat[2]


        curseur.execute("""SELECT musiques.id_musique, id_artiste, titre, duree, date_publication, paroles, chemin_mp3
                        FROM musiques JOIN listes_musiques ON musiques.id_musique = listes_musiques.id_musique
                        WHERE id_liste_lecture = ?;""", (id_liste,))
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

        liste = ll.ListeLecture(id_liste, nom_liste, description_liste, chemin_image, musiques)
    
        return liste.convertir_vers_dictionnaire()
    
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
