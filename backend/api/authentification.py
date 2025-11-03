from fastapi import APIRouter, Request
import bcrypt

from backend.connection import get_connection

router = APIRouter(
    prefix="/authentifier" 
)


CHEMIN_BD = "../../ressources_bd/bassd.db" 

@router.post("/")
async def verifier_information_authentification(request: Request):
    donnees = await request.json()
    courriel = donnees.get("identifiant")
    mot_passe = donnees.get("motdepasse")

    message_erreur_authentification = "La combinaison courriel / mot de passe est incorrecte"
    message_erreur_champs_manquant = "Veuillez remplir l'ensemble des chanps"
    message_erreur_bd = "Erreur lors de l'authentification"

    # Verifier si les champs sont bien remplis

    if not courriel or not mot_passe:
        return {"ok": False, "message": message_erreur_champs_manquant}

    mot_passe_hache = bcrypt.hashpw(mot_passe.encode("utf-8"), bcrypt.gensalt(12)).decode("utf-8")

    # Fonction pour determiner si le mot de passe est le bon
    connexion = None 
    try:
        connexion = get_connection()
        curseur = connexion.cursor()
        curseur.execute("SELECT mot_passe FROM utilisateurs WHERE adresse_courriel = ? LIMIT 1", (courriel,))
        resultat = curseur.fetchone()
        
        if resultat is None:
            return {"ok": False, "message": message_erreur_authentification}
        
        mot_passe_hache = resultat[0]

        if bcrypt.checkpw(mot_passe.encode("utf-8"), mot_passe_hache.encode("utf-8")):
            return {"ok": True, "message": ""}
        else:
            return {"ok": False, "message": message_erreur_authentification}
    except Exception as e:
            return {"ok": False, "message": message_erreur_bd}
    finally:
        if connexion is not None:
            connexion.close()
