from fastapi import APIRouter, Request, HTTPException, UploadFile, File, Form
from app.services import musique as m
import os
import uuid
import sqlite3
import shutil

NOM_REP_RESSOURCES = "ressources_bd"
NOM_REP_IMAGES = "fichiers_png"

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
            "chemin_image": __securiser_chemin_image(album[3]),
            "musiques": [m.convertir_vers_dictionnaire() for m in musiques]
        }

    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
    

@router.post("/nouveau/")
async def modifier_liste(
    request: Request,
    pochette: UploadFile | None = File(None),
    titre: str = Form(...),
    anneeAlbum: str = Form(...),
    typeAlbum: str = Form(...)
):
    # Validation cookie
    user_id = request.cookies.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    if not __verifier_role_utilisateur(request, user_id):
        raise HTTPException(status_code=403, detail="Utilisateur n'a pas les permissions")
    
    # Validation fichier
    chemin_image = ""
    if pochette is not None:
        extension_permises = {"jpeg", "jpg", "png", "svg"}
        extension_fichier = pochette.filename.rsplit(".", 1)[-1].lower()
        if extension_fichier not in extension_permises or pochette.content_type not in ["image/png", "image/jpeg", "image/svg+xml"]:
            raise HTTPException(status_code=400, detail="Type image non autorisé")
        # Créer le chemin du fichier
        nouveau_nom_fichier = f"{uuid.uuid4()}.{extension_fichier}"
        chemin_rep_ressources = os.path.join(os.path.dirname(os.getcwd()), NOM_REP_RESSOURCES)
        chemin_image = os.path.join(chemin_rep_ressources, NOM_REP_IMAGES, nouveau_nom_fichier)
   
    # Copie le fichier dans le chemin donné
    with open(chemin_image, "wb") as buffer:
        shutil.copyfileobj(pochette.file, buffer)

    # Validation champs album
    annee = int(anneeAlbum)
    if (not titre or typeAlbum not in ["single", "microalbum", "album", "compilation"] or not anneeAlbum):
        raise HTTPException(status_code=400, detail="Information de l'album invalide")

    # Ajouter l'album a la base de données
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("""
            INSERT INTO albums(id_artiste, titre, type, date_publication, chemin_image)
            VALUES(?, ?, ?, ?, ?) ON CONFLICT(id_artiste, titre, type) DO NOTHING
        """,(user_id, titre, typeAlbum, anneeAlbum, chemin_image))
        connexion.commit() 
        nouvel_id = curseur.lastrowid
        return {"ok": True, "id_album": nouvel_id}
        
    except Exception as e:
        print(e)

def __verifier_role_utilisateur(request, id):
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("""
            SELECT nom_utilisateur FROM utilisateurs
            WHERE id_utilisateur = ? AND role = 'artiste'
        """, (id,))
        resultat = curseur.fetchone()
        if resultat:
            return True
        return False
    except Exception as e:
        print(e)

def __securiser_chemin_image(chemin):
    if chemin is None:
        return ""
    pos = chemin.find("fichiers_png/")
    if pos != -1:
        return "http://localhost:8000/fichiers_png/" + chemin[pos + len("fichiers_png/"):] 
    else:
        return chemin