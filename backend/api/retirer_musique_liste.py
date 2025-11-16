from fastapi import APIRouter, HTTPException
from connection import get_connection

router = APIRouter()

@router.delete("/supprimer_musique_liste/{id_liste}/musique/{id_musique}")
async def supprimer_musique_liste(id_liste: int, id_musique: int):
    connexion = None
    
    try:
        connexion = get_connection()
        cursor = connexion.cursor()

        # musique dans la liste ??
        cursor.execute("""
            SELECT 1 FROM listes_musiques
            WHERE id_liste_lecture = ? AND id_musique = ?
        """, (id_liste, id_musique))

        if cursor.fetchone() is None:
            raise HTTPException(status_code=404, detail="you cant remove what aint there :)")

        # retrait musique
        cursor.execute("""
            DELETE FROM listes_musiques
            WHERE id_liste_lecture = ? AND id_musique = ?
        """, (id_liste, id_musique))
        connexion.commit()

        return {"ok": True, "message": "musique supprimée de la liste"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Oopsy: {e}")

    finally:
        if connexion:
            connexion.close()
