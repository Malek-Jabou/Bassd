from fastapi import APIRouter, Request, HTTPException

router = APIRouter(prefix="/utilisateur_courant")

@router.get("/")
async def utilisateur_courant(request: Request):
    user_id = request.cookies.get("user_id")

    if not user_id:
        return None

    conn = request.app.state.bd
    cursor = conn.cursor()

    try:
        # Infos de base + profil + préférences (thème)
        cursor.execute("""
            SELECT
                u.id_utilisateur,
                u.nom_utilisateur,
                u.adresse_courriel,
                u.role,
                IFNULL(p.biographie, ''),
                IFNULL(p.pays, ''),
                IFNULL(pr.theme_application, 'sombre')
            FROM utilisateurs u
            LEFT JOIN profils p ON u.id_utilisateur = p.id_utilisateur
            LEFT JOIN preferences pr ON u.id_utilisateur = pr.id_utilisateur
            WHERE u.id_utilisateur = ?
        """, (user_id,))
        utilisateur = cursor.fetchone()

        if not utilisateur:
            raise HTTPException(status_code=404, detail="Utilisateur introuvable")

        (
            id_utilisateur,
            nom_utilisateur,
            courriel,
            role,
            bio,
            pays,
            theme,
        ) = utilisateur

        return {
            "id_utilisateur": id_utilisateur,
            "nom_utilisateur": nom_utilisateur,
            "courriel": courriel,
            "role": role,
            "bio": bio,
            "pays": pays,
            "theme": theme,
        }

    except Exception as e:
        print("Erreur utilisateur_courant:", e)
        raise HTTPException(status_code=500, detail=f"Aie aie aie: {e}")
