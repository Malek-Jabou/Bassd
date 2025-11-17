import sqlite3
import os

# Constantes
REPERTOIRE_PARENT_RESSOURCES = "ressources_bd"
NOM_BD = "bassd.db"

def obtenir_chemin_bd():
    """
    Retourne le chemin complet vers la base de données SQLite.
    """
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__ + "../../..")))
    db_path = os.path.join(base_dir, REPERTOIRE_PARENT_RESSOURCES, NOM_BD)
    return db_path

def obtenir_connexion_bd():
    """
    Ouvre une connexion à la base de données SQLite et la retourne.
    """
    db_path = obtenir_chemin_bd()
    print(db_path)
    try:
        connexion = sqlite3.connect(db_path, check_same_thread=False)
        return connexion
    except sqlite3.Error as e:
        print(f"Erreur lors de la connexion à la BD : {e}")
        raise