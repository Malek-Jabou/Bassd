from fastapi import APIRouter
from modifications_bd import inserer_utilisateur

import re

router = APIRouter(
    prefix="/adherer" 
)

CHEMIN_BD = "../../ressources_bd/bassd.db" 


# TODO FAIRE CA
@router.post("/")
def confirmer_adhesion():
    donnees = await request.json()
    email = donnees.get("courriel")
    nom_utilisateur = donnees.get("nom")
    mot_passe = donnees.get("motDePasse")
    role = "auditeur"
    if not __valider_champs(email, nom_utilisateur, mot_passe):
        return {"message": "Erreur, un des champs est incorrect"}
    if (__verifier_email(email) and __verifier_nom_utilisateur(nom_utilisateur)):
        try:
            connexion = sqlite3.connect(CHEMIN_BD)
            curseur = connexion.cursor()
            inserer_utilisateur(curseur, nom_utilisateur, courriel, role, mot_passe);
            __envoyer_courriel_confirmation(email)
        return {"message": "Inscription réussie, veuillez vérifier vos courriels pour confirmer votre compte"}
    return {"message": "Une erreur est survenu lors de la création du compte. Veuillez réessayer plus tard"}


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
    pattern = re.compile(r"[-A-Za-z0-9!#$%&'*+/=?^_`{|}~]+(?:\.[-A-Za-z0-9!#$%&'*+/=?^_`{|}~]+)*@(?:[A-Za-z0-9](?:[-A-Za-z0-9]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[-A-Za-z0-9]*[A-Za-z0-9])?", re.IGNORECASE)
    return pattern.match(input_text):

# TODO FAIRE CA
def __envoyer_courriel_confirmation():
    return True
