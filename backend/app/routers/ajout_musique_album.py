from fastapi import FastAPI, Request, Form, File, UploadFile, HTTPException, APIRouter
import os
import sqlite3
from mutagen.mp3 import MP3
import uuid



router = APIRouter()

NOM_REP_RESSOURCES = "ressources_bd"
NOM_REP_AUDIO = "fichiers_png"

EXTENSIONS_PERMISES = {".mp3"}     # Grosse sécurité

@router.post("/ajouter-musique")
async def ajouter_musique(
    request: Request,
    id_artiste: int = Form(...),
    id_album: int = Form(...),
    titre: str = Form(...),
    date_publication: str = Form(...),
    paroles: str = Form(...),
    genres: str = Form(...),
    fichier: UploadFile = File(...)
):
    try:
        # on check l'extension
        ext = os.path.splitext(fichier.filename)[1].lower()
        if ext not in EXTENSIONS_PERMISES:
            raise HTTPException(status_code=400, detail="Extension de fichier non autorisée")

        nouveau_nom_fichier = f"{uuid.uuid4()}.png"
        chemin_rep_ressources = os.path.join(os.path.dirname(os.getcwd()), NOM_REP_RESSOURCES)
        file_path = os.path.join(chemin_rep_ressources, NOM_REP_AUDIO, nouveau_nom_fichier)
        with open(file_path, "wb") as f:
            f.write(await fichier.read())

        # extraction duree
        try:
            audio = MP3(file_path)
            duree = int(audio.info.length)
        except Exception:
            raise HTTPException(status_code=400, detail="Erreur lors de la lecture de la durée du fichier MP3")
        
        conn = request.app.state.bd
        cursor = conn.cursor()

        # on insere la musique
        cursor.execute("""
            INSERT INTO musiques(id_artiste, titre, duree, date_publication, paroles, chemin_mp3)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(id_artiste, titre) DO NOTHING
        """, (id_artiste, titre, duree, date_publication, paroles, file_path))

        # recupere l'id de la musique qu'on vient d'insérer
        cursor.execute("""
            SELECT id_musique FROM musiques
            WHERE id_artiste = ? AND titre = ?
        """, (id_artiste, titre))
        id_musique = cursor.fetchone()[0]

        cursor.execute("""
            INSERT INTO albums_musiques(id_album, id_musique)
            VALUES (?, ?)
            ON CONFLICT(id_album, id_musique) DO NOTHING
        """, (id_album, id_musique))

        cursor.execute("""
            INSERT INTO artistes_musiques(id_artiste, id_musique)
            VALUES (?, ?)
            ON CONFLICT(id_artiste, id_musique) DO NOTHING
        """, (id_artiste, id_musique))

        for genre in [g.strip() for g in genres.split(",") if g.strip()]:
            cursor.execute("""
                INSERT INTO genres_musicaux(nom_genre)
                VALUES (?)
                ON CONFLICT(nom_genre) DO NOTHING
            """, (genre,))

            cursor.execute("SELECT id_genre FROM genres_musicaux WHERE nom_genre = ?", (genre,))
            id_genre = cursor.fetchone()[0]

            cursor.execute("""
                INSERT INTO musiques_genre(id_musique, id_genre)
                VALUES (?, ?)
                ON CONFLICT(id_musique, id_genre) DO NOTHING
            """, (id_musique, id_genre))

        conn.commit()

        return {
            "ok": True,
            "id_musique": id_musique,
            "duree_detectee": duree,
            "message": "Musique ajoutée"
        }

    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail=f"Erreur interne: {e}")