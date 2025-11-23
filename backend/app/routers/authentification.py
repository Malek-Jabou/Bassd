from fastapi import APIRouter, Request, Response, HTTPException
import bcrypt

router = APIRouter( 
)

@router.post("/authentifier")
@router.post("/authentifier")
async def verifier_information_authentification(request: Request,response: Response):
    donnees = await request.json()
    courriel = donnees.get("identifiant")
    mot_passe = donnees.get("motdepasse")

    message_erreur_authentification = "La combinaison courriel / mot de passe est incorrecte"
    message_erreur_champs_manquant = "Veuillez remplir l'ensemble des chanps"

    # Vérifier si les champs sont bien remplis
    if not courriel or not mot_passe:
        return {"ok": False, "message": message_erreur_champs_manquant}

    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()
        curseur.execute(
            "SELECT id_utilisateur, mot_passe FROM utilisateurs WHERE adresse_courriel = ? LIMIT 1",
            (courriel,)
        )
        resultat = curseur.fetchone()
        
        if resultat is None:
            return {"ok": False, "detail": message_erreur_authentification}
        
        id_utilisateur, mot_passe_hache = resultat

        # Vérification du mot de passe
        if bcrypt.checkpw(mot_passe.encode("utf-8"), mot_passe_hache.encode("utf-8")):
            response.set_cookie(
                key="user_id",
                value=str(id_utilisateur),
                httponly=True, 
                samesite="lax",
                secure=False,
                path="/"
            )
            print("what the fuck man!")
            return {"ok": True, "detail": ""}
        else:
            return {"ok": False, "detail": message_erreur_authentification}
    
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")

@router.post("/deconnecter")
async def deconnecter_utilisateur(response: Response):
    response.delete_cookie("user_id")
    return {"detail": "Déconnexion réussie"}