from fastapi import APIRouter, Request, HTTPException
import datetime
from connection import get_connection

router = APIRouter(
    prefix="/liste"
)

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
        connexion = get_connection()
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
    finally:
        if connexion:
            connexion.close()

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
        curseur.execute(" SELECT nom_liste, description_liste, est_publique from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?; ", (identifiant, user_id,))
        resultat = curseur.fetchone()
        if not resultat:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        nom_liste, description_liste, est_publique = resultat
        donnees_liste = {
            "nom": nom_liste,
            "description": description_liste,
            "publique": bool(est_publique)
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

    if identifiant is None or not nom or not description or publique is None:
        raise HTTPException(status_code=400, detail="Erreur lors de la modification demandée")

    connexion = None
    try:
        connexion = get_connection()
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
    finally:
        if connexion:
            connexion.close()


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
        connexion = get_connection()
        curseur = connexion.cursor()
        curseur.execute(" DELETE from listes_lecture WHERE id_liste_lecture = ? AND id_utilisateur = ?; ", (identifiant, user_id,))
        curseur.execute(""" DELETE FROM listes_musiques WHERE id_liste_lecture NOT IN (SELECT id_liste_lecture FROM listes_lecture)""")
        connexion.commit()
        if curseur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Liste non trouvée ou accès refusé")
        return {"ok": True, "message": "La liste a bien été supprimé."}
    finally:
        if connexion:
            connexion.close()