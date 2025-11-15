from fastapi import APIRouter, Request, HTTPException
import sqlite3
import bcrypt
import os
import uuid
from connection import get_connection

router = APIRouter(
    prefix="/liste"
)

NOM_REP_RESSOURCES = "ressources_bd"
NOM_REP_IMAGES = "fichiers_png"

@router.post("/obtenir_liste/")
async def obtenir_liste(request: Request):
    user_id = request.cookies.get("user_id")
    
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    donnees = await request.json()
    identifiant = donnees.get("id")
    if not id:
        raise HTTPException(status_code=400, detail="Aucune liste demandée")
    connexion = None
    try:
        connexion = get_connection()
        curseur = connexion.cursor()
        curseur.execute(" SELECT nom_liste, description_liste, est_publique, chemin_image from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?; ", (identifiant, user_id,))
        resultat = curseur.fetchone()
        if not resultat:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        nom_liste, description_liste, est_publique, chemin_image = resultat
        donnees_liste = {
            "nom": nom_liste,
            "description": description_liste,
            "publique": bool(est_publique),
            "cheminImage": chemin_image
        }
        return donnees_liste
    finally:
        if connexion:
            connexion.close()



@router.post("/modifier_liste/")
async def modifier_liste(request: Request):
    user_id = request.cookies.get("user_id")
    
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    donnees = await request.json()
    identifiant = donnees.get("id")       
    nom = donnees.get("nom")
    description = donnees.get("description")
    publique = donnees.get("publique")
    chemin_image = donnees.get("cheminImage")

    if identifiant is None or not nom or not description or not chemin_image or publique is None:
        raise HTTPException(status_code=400, detail="Erreur lors de la modification demandée")

    connexion = None
    try:
        nom_image_liste = f"{uuid.uuid4()}.png"
        chemin_rep_ressources = os.path.join(os.path.dirname(os.getcwd()), NOM_REP_RESSOURCES)
        chemin_image = os.path.join(chemin_rep_ressources, NOM_REP_IMAGES, nom_image_liste)
        print(chemin_image)
        connexion = get_connection()
        curseur = connexion.cursor()
        curseur.execute(""" UPDATE listes_lecture 
                            SET nom_liste = ?,
                            description_liste = ?,
                            est_publique = ?,
                            chemin_image = ?
                            WHERE id_liste_lecture = ? AND id_utilisateur = ?;
                            """, (nom, description, publique, chemin_image, identifiant, user_id,))
        if curseur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        connexion.commit()
        return {"ok": True, "message": "Changements sauvegardés."}
    finally:
        if connexion:
            connexion.close()

