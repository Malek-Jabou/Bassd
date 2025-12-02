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

        curseur.execute(
            """SELECT nom_liste, nom_createur, description_liste, chemin_image 
               FROM listes_lecture 
               WHERE id_utilisateur = ? AND id_liste_lecture = ?""",
            (user_id, id_liste,)
        )
        resultat = curseur.fetchone()
        if not resultat:
            return None

        nom_liste = resultat[0]
        nom_createur = resultat[1]
        description_liste = resultat[2]
        chemin_image = resultat[3]


        curseur.execute(
            """SELECT m.id_musique, m.id_artiste, u.nom_utilisateur AS nom_artiste, m.titre, m.duree, 
                      m.date_publication, m.paroles, m.chemin_mp3, 
                      a.id_album, a.titre, a.chemin_image AS nom_album
               FROM musiques m
               JOIN listes_musiques lm ON m.id_musique = lm.id_musique
               JOIN utilisateurs u ON m.id_artiste = u.id_utilisateur
               LEFT JOIN albums_musiques am ON m.id_musique = am.id_musique
               LEFT JOIN albums a ON am.id_album = a.id_album
               WHERE lm.id_liste_lecture = ?""",
            (id_liste,)
        )
        resultats = curseur.fetchall()

        musiques = [
            m.Musique(
                id_musique=musique[0],
                id_artiste=musique[1],
                nom_artiste=musique[2],
                titre=musique[3],
                duree=musique[4],
                date_publication=musique[5],
                paroles=musique[6],
                chemin_fichier=musique[7],
                id_album=musique[8],
                nom_album=musique[9],
                chemin_image=musique[10]
            )
            for musique in resultats
        ]

        liste = ll.ListeLecture(id_liste, nom_liste, nom_createur, description_liste, chemin_image, musiques)
        return liste.convertir_vers_dictionnaire()

    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Ne trouve pas la liste de lecture")
