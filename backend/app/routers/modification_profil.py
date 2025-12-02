from fastapi import APIRouter, Request, HTTPException
import bcrypt

router = APIRouter(prefix="/modification_profil")

@router.patch("/")
async def modification_profil(request: Request):
    user_id = request.cookies.get("user_id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Utilisateur non authentifié")

    data = await request.json()
    nom = data.get("nom")
    courriel = data.get("courriel")
    mot_de_passe = data.get("mot_de_passe")
    bio = data.get("bio")
    theme = (data.get("theme") or "").strip().lower()

    # Validations simples
    if not nom or not courriel or not mot_de_passe:
        raise HTTPException(status_code=400, detail="Champs manquants")

    if theme and theme not in ("clair", "sombre"):
        raise HTTPException(status_code=400, detail="Thème invalide")

    mot_de_passe_hache = bcrypt.hashpw(
        mot_de_passe.encode("utf-8"),
        bcrypt.gensalt(12)
    ).decode("utf-8")

    try:
        connexion = request.app.state.bd
        cursor = connexion.cursor()

        # Vérifier que l'utilisateur existe
        cursor.execute(
            "SELECT 1 FROM utilisateurs WHERE id_utilisateur = ?",
            (user_id,)
        )
        if not cursor.fetchone():
            return {"ok": False, "message": "Utilisateur introuvable."}

        # Mise à jour des infos de base
        cursor.execute(
            """
            UPDATE utilisateurs
            SET nom_utilisateur = ?, adresse_courriel = ?, mot_passe = ?
            WHERE id_utilisateur = ?
            """,
            (nom, courriel, mot_de_passe_hache, user_id)
        )

        if bio is not None:
            cursor.execute(
                """
                UPDATE profils
                SET biographie = ?
                WHERE id_utilisateur = ?
                """,
                (bio, user_id)
            )

        if theme:
            cursor.execute(
                """
                UPDATE preferences
                SET theme_application = ?
                WHERE id_utilisateur = ?
                """,
                (theme, user_id)
            )

        connexion.commit()
        return {"ok": True, "message": "Succès."}

    except Exception as e:
        print("Erreur modification_profil:", e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")