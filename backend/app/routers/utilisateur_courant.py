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
        cursor.execute("""
            SELECT
                u.id_utilisateur,
                u.nom_utilisateur,
                u.adresse_courriel,
                u.role,
                p.biographie,
                p.pays
            FROM utilisateurs u
            JOIN profils p ON u.id_utilisateur = p.id_utilisateur
            WHERE u.id_utilisateur = ?
        """, (user_id,))
        utilisateur = cursor.fetchone()

        if not utilisateur:
            raise HTTPException(status_code=404, detail="Utilisateur introuvable")

        return {
            "id_utilisateur": utilisateur[0],
            "nom_utilisateur": utilisateur[1],
            "courriel": utilisateur[2],
            "role": utilisateur[3],
            "bio": utilisateur[4] or "",
            "pays": utilisateur[5] or "",
        }

    except Exception as e:
        print("Erreur utilisateur_courant:", e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
