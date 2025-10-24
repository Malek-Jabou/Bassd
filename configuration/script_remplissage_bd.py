import requests
import os
import sqlite3
import datetime

NOM_REP_RESSOURCES = "ressources_bd"
URL_JAMENDO = "https://api.jamendo.com/v3.0/tracks/"


def recuperer_infos_musique():
    params_get = {
        "client_id": "72f6e520",
        "limit": 1,
        "offset": 0,
        "format": "json",
        "audioformat": "mp32",
        "include": "musicinfo",
        "order": "listens_total"
    }

    reponse = requests.get(URL_JAMENDO, params_get)
    donnees_musiques = reponse.json()["results"]

    for musique in donnees_musiques:
        print(musique["artist_name"])


recuperer_infos_musique()