from fastapi import APIRouter, HTTPException, Request
from app.services import musique as m
from app.services import artiste as a
from app.services import resultat_recherche as rr

router = APIRouter()

@router.get("/recherche")
def effectuer_recherche_vide():
    return {}

@router.get("/recherche/{motif}")
def effectuer_recherche(motif: str, request: Request):
    connexion = None
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("""
            SELECT m.id_musique, u.nom_utilisateur, m.titre,  
                m.duree, a.chemin_image, a.id_album, m.id_artiste from musiques m 
            JOIN utilisateurs u ON m.id_artiste = u.id_utilisateur 
            JOIN albums_musiques am ON am.id_musique = m.id_musique 
            JOIN albums a on am.id_album = a.id_album 
            WHERE lower(m.titre) like lower(?);""", (f'%{motif}%',))
        resultats = curseur.fetchall()

        musiques = [
            m.Musique(
                id_musique=musique[0],
                nom_artiste=musique[1],
                titre=musique[2],
                duree=musique[3],
                chemin_image=musique[4],
                id_album=musique[5],
                id_artiste=musique[6]
            )
            for musique in resultats
        ]

        curseur.execute("""
            SELECT id_utilisateur, nom_utilisateur FROM utilisateurs
            WHERE role = 'artiste' AND nom_utilisateur like lower(?);""", (f'%{motif}%',))
        
        resultats = curseur.fetchall()

        artistes = [
            a.Artiste(
                id_artiste=artiste[0],
                nom_artiste=artiste[1]
            )
            for artiste in resultats
        ]

        resultat_recherche = rr.ResultatRecherche(musiques, artistes)

        return resultat_recherche.convertir_vers_dictionnaire()
        
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
