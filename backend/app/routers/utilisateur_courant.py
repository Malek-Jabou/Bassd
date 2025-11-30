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
        # Infos de base + profil
        cursor.execute("""
            SELECT
                u.id_utilisateur,
                u.nom_utilisateur,
                u.adresse_courriel,
                u.role,
                IFNULL(p.biographie, ''),
                IFNULL(p.pays, '')
            FROM utilisateurs u
            LEFT JOIN profils p ON u.id_utilisateur = p.id_utilisateur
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
        ) = utilisateur

        result = {
            "id_utilisateur": id_utilisateur,  # 👈 important pour ton wrapper
            "nom_utilisateur": nom_utilisateur,
            "courriel": courriel,
            "role": role,
            "bio": bio,
            "pays": pays,
        }

        # Si l'utilisateur est artiste, on ajoute ses albums
        if role == "artiste":
            cursor.execute("""
                SELECT id_album, titre, type, date_publication, chemin_image
                FROM albums
                WHERE id_artiste = ?
            """, (user_id,))
            albums = cursor.fetchall()

            albums_list = [
                {
                    "id_album": a[0],
                    "titre": a[1],
                    "type": a[2],
                    "date_publication": a[3],
                    "chemin_image": a[4],
                }
                for a in albums
            ]

            result["albums"] = albums_list

        return result

    except Exception as e:
        print("Erreur utilisateur_courant:", e)
        raise HTTPException(status_code=500, detail=f"Aie aie aie: {e}")
