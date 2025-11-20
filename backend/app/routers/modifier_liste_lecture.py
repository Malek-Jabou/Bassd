from fastapi import APIRouter, Request, HTTPException, UploadFile, File, Form
import sqlite3
import datetime
import bcrypt
import os
import uuid
import shutil

router = APIRouter(
    prefix="/liste"
)

NOM_REP_RESSOURCES = "ressources_bd"
NOM_REP_IMAGES = "fichiers_png"

@router.post("/creer_liste/")
async def creer_liste(request: Request):
    user_id = request.cookies.get("user_id")

    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")
    
    donnees = await request.json()       
    nom = donnees.get("nom")
    description = donnees.get("description")
    publique = donnees.get("publique")

    if not nom or nom.strip() == "" or not description or description.strip() == "" or publique is None:
        raise HTTPException(status_code=400, detail="Des données invalides ont été envoyées lors de la création")

    connexion = None
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute(""" SELECT nom_utilisateur FROM utilisateurs WHERE id_utilisateur = ?""", user_id)

        colonne_nom_utilisateur = curseur.fetchone()

        if colonne_nom_utilisateur is None:
            raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
        
        nom_utilisateur = colonne_nom_utilisateur[0]
        date = datetime.datetime.today()

        curseur.execute(""" INSERT INTO listes_lecture(id_utilisateur, nom_liste, description_liste, 
                                nom_createur, date_creation, est_publique, chemin_image)
                            VALUES(?, ?, ?, ?, ?, ?, ?)
                            
                            """, (user_id, nom, description, nom_utilisateur, date, publique, None))
        if curseur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        connexion.commit()
        return {"ok": True, "message": "Changements sauvegardés."}
    
    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")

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
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute(" SELECT nom_liste, description_liste, est_publique, chemin_image from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?; ", (identifiant, user_id,))
        resultat = curseur.fetchone()
        if not resultat:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        nom_liste, description_liste, est_publique, chemin_image = resultat
        chemin_image = __securiser_chemin_image(chemin_image)
        donnees_liste = {
            "nom": nom_liste,
            "description": description_liste,
            "publique": bool(est_publique),
            "cheminImage": chemin_image
        }
        return donnees_liste
    
    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")


def __securiser_chemin_image(chemin):
    if chemin is None:
        return ""
    pos = chemin.find("fichiers_png/")
    if pos != -1:
        return "http://localhost:8000/fichiers_png/" + chemin[pos + len("fichiers_png/"):] 
    else:
        return chemin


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

    if identifiant is None or not nom or not description or publique is None:
        raise HTTPException(status_code=400, detail="Erreur lors de la modification demandée")

    connexion = None
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute(""" UPDATE listes_lecture 
                            SET nom_liste = ?,
                            description_liste = ?,
                            est_publique = ?
                            WHERE id_liste_lecture = ? AND id_utilisateur = ?;
                            """, (nom, description, publique, identifiant, user_id,))
        if curseur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        connexion.commit()
        return {"ok": True, "message": "Changements sauvegardés."}
    
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")

@router.post("/modifier_image/")
async def modifier_liste(
    request: Request,
    image: UploadFile = File(...),
    id_liste: str = Form(...)
):

    # Validation cookie
    user_id = request.cookies.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    # Validation id_liste
    if not id_liste:
        raise HTTPException(status_code=400, detail="Aucune liste demandée")

    # Validation fichier
    extension_permises = {"jpeg", "jpg", "png", "svg"}
    extension_fichier = image.filename.rsplit(".", 1)[-1].lower()
    if extension_fichier not in extension_permises or image.content_type not in ["image/png", "image/jpeg", "image/svg+xml"]:
        raise HTTPException(status_code=400, detail="Type image non autorisé")
    
    # Créer le chemin du fichier
    nouveau_nom_fichier = f"{uuid.uuid4()}.{extension_fichier}"
    chemin_rep_ressources = os.path.join(os.path.dirname(os.getcwd()), NOM_REP_RESSOURCES)
    chemin_image = os.path.join(chemin_rep_ressources, NOM_REP_IMAGES, nouveau_nom_fichier)

    # Copie le fichier dans le chemin donné
    with open(chemin_image, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    # Obtenir le chemin de l'ancienne image
    connexion = None
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("SELECT chemin_image from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?;", (id_liste, user_id,))
        resultat = curseur.fetchone()

        # Supprimer l'ancienne image
        if not resultat:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        __retirer_fichier(resultat[0])

        # Met a jour le chemin de l'image dans la base de données
        curseur.execute("UPDATE listes_lecture SET chemin_image = ? WHERE id_liste_lecture = ? AND id_utilisateur = ?;", (chemin_image, id_liste, user_id))
        if curseur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        connexion.commit()
        return {"ok": True, "message": "Changements sauvegardés."}

    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")

@router.post("/supprimer_liste/")
async def supprimer_liste(request: Request):
    user_id = request.cookies.get("user_id")
    
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    donnees = await request.json()
    identifiant = donnees.get("id")
    if not id:
        raise HTTPException(status_code=400, detail="Aucune liste demandée")

    connexion = None
    try:
        # Obtenir le chemin du fichier actuel -> Le retirer avant de retirer le tout de la bd
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute("SELECT chemin_image from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?;", (identifiant, user_id,))
        resultat = curseur.fetchone()
        if not resultat:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        __retirer_fichier(resultat[0])

        curseur.execute(" DELETE from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?; ", (identifiant, user_id,))
        curseur.execute(""" DELETE FROM listes_musiques WHERE id_liste_lecture NOT IN (SELECT id_liste_lecture FROM listes_lecture)""")
        connexion.commit()
        if curseur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        return {"ok": True, "message": "La liste a bien été supprimé."}
    
    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")


def __retirer_fichier(chemin_fichier):
    if chemin_fichier and os.path.exists(chemin_fichier):
        if chemin_fichier.lower().endswith(('.png', '.jpg', '.jpeg', '.svg')):
            os.remove(chemin_fichier)