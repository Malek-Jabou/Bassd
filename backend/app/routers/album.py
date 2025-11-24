from fastapi import APIRouter, Request, HTTPException
from app.services import musique as m
import sqlite3

router = APIRouter(prefix="/album")

@router.get("/{id_album}/obtenir_album/")
def obtenir_album(id_album: int, request: Request):
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()

        # Album
        curseur.execute("""
            SELECT titre, type, date_publication, chemin_image
            FROM albums
            WHERE id_album = ?
        """, (id_album,))
        album = curseur.fetchone()
        if not album:
            return None

        # Musiques avec nom de l'artiste depuis utilisateurs
        curseur.execute("""
            SELECT musiques.id_musique,
                   musiques.id_artiste,
                   utilisateurs.nom_utilisateur,   -- <-- le nom de l'artiste
                   musiques.titre,
                   musiques.duree,
                   musiques.date_publication,
                   musiques.paroles,
                   musiques.chemin_mp3
            FROM musiques
            JOIN albums_musiques ON musiques.id_musique = albums_musiques.id_musique
            JOIN utilisateurs ON musiques.id_artiste = utilisateurs.id_utilisateur
            WHERE id_album = ?
        """, (id_album,))
        resultats = curseur.fetchall()

        musiques = [
            m.Musique(
                id_musique=musique[0],
                nom_artiste=musique[2],
                titre=musique[3],
                duree=musique[4],
                date_publication=musique[5],
                paroles=musique[6],
                chemin_fichier=musique[7],
                id_album=id_album,
                nom_album=album[0]
            )
            for musique in resultats
        ]

        return {
            "id_album": id_album,
            "titre": album[0],
            "type": album[1],
            "date_publication": album[2],
            "chemin_image": album[3],
            "musiques": [m.convertir_vers_dictionnaire() for m in musiques]
        }

    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")