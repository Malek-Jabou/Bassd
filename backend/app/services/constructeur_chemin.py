URL_FICHIER_PNG = "http://localhost:8000/fichiers_png/"
URL_FICHIER_MP3 = "http://localhost:8000/fichiers_mp3/"

NOM_REP_MP3 = "fichiers_mp3/"
NOM_REP_PNG = "fichiers_png/"

def construire_chemin(chemin, url_localhost, nom_rep_fichier):
        if chemin is None:
            return ""
        pos = chemin.find(nom_rep_fichier)
        if pos != -1:
            return url_localhost + chemin[pos + len(nom_rep_fichier):] 
        else:
            return chemin