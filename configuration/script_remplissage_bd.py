import requests
import sqlite3
import os
import uuid
from datetime import datetime
from backend.app.bd import modifications_bd as mod_bd

NOM_REP_RESSOURCES = "ressources_bd"
NOM_BD = "bassd.db"
NOM_REP_IMAGES = "fichiers_png"
NOM_REP_AUDIO = "fichiers_mp3"
URL_JAMENDO = "https://api.jamendo.com/v3.0/tracks/"

MSG_ERR_IMG_INVALIDE = "Erreur : l'image de la musique ne s'est pas téléchargée sur le système."
MSG_ERR_AUDIO_INVALIDE = "Erreur : l'audio de la musique ne s'est pas téléchargé sur le système."

def telecharger_fichier(url, chemin_reception):
    reponse = requests.get(url, timeout=5)
    if (reponse.status_code == 200):
        with open(chemin_reception, "wb") as f:
            f.write(reponse.content)
            return True
    return False


def recuperer_infos_musique():
    params_get = {
        "client_id": "72f6e520",
        "limit": 7,
        "offset": 0,
        "format": "json",
        "audioformat": "mp32",
        "include": "musicinfo",
        "order": "listens_total"
    }

    reponse = requests.get(URL_JAMENDO, params_get)
    donnees_musiques = reponse.json()["results"]

    try:
        chemin_rep_ressources = os.path.join(os.getcwd(), NOM_REP_RESSOURCES)
        print(os.path.join(chemin_rep_ressources, NOM_BD))

        connexion = sqlite3.connect(os.path.join(chemin_rep_ressources, NOM_BD))
        curseur = connexion.cursor()

        for musique in donnees_musiques:

            if not musique["audiodownload_allowed"]:
                continue

            # Insertion de l'utilisateur
            nom_utilisateur = musique["artist_name"]
            courriel = nom_utilisateur.replace(" ", "")
            id_utilisateur = mod_bd.inserer_utilisateur(curseur, nom_utilisateur, courriel, "artiste", nom_utilisateur)

            # Insertion album
            # Sélection d'un nom d'image avec uuid
            nom_image_album = f"{uuid.uuid4()}.png"
            chemin_reception_image = os.path.join(chemin_rep_ressources, NOM_REP_IMAGES, nom_image_album)
            date_publication = datetime.strptime(musique["releasedate"], "%Y-%m-%d")

            if not telecharger_fichier(musique["album_image"], chemin_reception_image):
                print(MSG_ERR_IMG_INVALIDE)
                exit(1)

            id_album = mod_bd.inserer_album(curseur, id_utilisateur, musique["album_name"], "album", date_publication, chemin_reception_image)

            # Insertion musique
            # Sélection d'un nom d'audio avec uuid
            nom_audio_musique = f"{uuid.uuid4()}.mp3"
            chemin_reception_audio = os.path.join(chemin_rep_ressources, NOM_REP_AUDIO, nom_audio_musique)


            if not telecharger_fichier(musique["audiodownload"], chemin_reception_audio):
                print(MSG_ERR_IMG_INVALIDE)
                exit(1)

            mod_bd.inserer_musique(curseur, id_utilisateur, id_album, musique["name"], musique["duration"], date_publication, None, chemin_reception_audio, musique["musicinfo"]["tags"]["genres"])
            print(f"Insertion de {musique["name"]} réussie")

        connexion.commit()
        connexion.close()

    except sqlite3.Error as erreur:
        print(f"Erreur produite lors du remplissage de la BD : {erreur}")
        exit(1)

recuperer_infos_musique()