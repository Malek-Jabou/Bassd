import sqlite3
import os

# Noms des répertoires et noms des fichiers utiles pour le script
REPERTOIRE_PARENT_RESSOURCES = "ressources_bd"
REPERTOIRE_MP3 = "fichiers_mp3"
REPERTOIRE_IMAGES = "fichiers_png"
NOM_BD = "bassd.db"
NOM_SCRIPT_CREATION_BD = "creation_table_base_donnees.sql"

# Messages du script
MSG_CREATION_REP_REUSSIE = "Création des répertoires de ressources réussie !"
MSG_CREATION_BD_REUSSIE = "Création initiale de la BD réussie !"
MSG_ERR_REP_EXISTANTS = "Erreur : les répertoires associés aux ressources sont déjà existants."
MSG_ERR_SQLITE3 = "Erreur lors de la création de la BD : "

def creer_structure_ressources():

    try:
        chemin_rep_ressources = os.path.join(os.getcwd(), "..", REPERTOIRE_PARENT_RESSOURCES)
        os.makedirs(chemin_rep_ressources)

        chemin_rep_mp3 = os.path.join(chemin_rep_ressources, REPERTOIRE_MP3)
        chemin_rep_png = os.path.join(chemin_rep_ressources, REPERTOIRE_IMAGES)
        os.mkdir(chemin_rep_mp3)
        os.mkdir(chemin_rep_png)

        print(MSG_CREATION_REP_REUSSIE)

    except FileExistsError:
        print(MSG_ERR_REP_EXISTANTS)
        exit(1)

def initialiser_bd():
    chemin_rep_ressources = os.path.join(os.getcwd(), "..", REPERTOIRE_PARENT_RESSOURCES, NOM_BD)

    try:
        connexion = sqlite3.connect(chemin_rep_ressources)

        with open(NOM_SCRIPT_CREATION_BD, "r") as f:
            connexion.executescript(f.read())
        
        connexion.commit()
        connexion.close()
        print(MSG_CREATION_BD_REUSSIE)

    except sqlite3.Error as erreur:
        print(MSG_ERR_SQLITE3 + str(erreur))
        exit(1)

creer_structure_ressources()
initialiser_bd()