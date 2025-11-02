from fastapi import APIRouter
from modifications_bd import inserer_utilisateur

router = APIRouter(
    prefix="/adherer" 
)

# TODO FAIRE CA
@router.post("/")
def confirmer_adhesion():
    donnees = await request.json()
    email = donnees.get("courriel")
    nom_utilisateur = donnees.get("nom")
    mot_passe = donnees.get("motDePasse")
    role = "auditeur"

    if (__valider_champs() and __verifier_email):
        __envoyer_courriel_confirmation(email)
        inserer_utilisateur(nom_utilisateur, courriel, role, mot_passe);
        return {"message": "ok"}
    return {"message": "erreur"}


# TODO FAIRE CA
@router.post("/verifier-email")
def verifier_email():
    return {"message": "", "utilisee": False}


# TODO FAIRE CA
@router.post("/verifier-nom")
def verfier_nom_utilisateur():
    return {"message": "", "utilisee": False}


# TODO FAIRE CA
def __valider_champs(email, nom_utilisateur, mot_passe):
    if not email or not nom_utilisateur or not mot_passe:
        return False
    return True

# TODO FAIRE CA
def __envoyer_courriel_confirmation():
    return True
