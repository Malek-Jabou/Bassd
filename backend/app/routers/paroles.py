from fastapi import APIRouter, HTTPException, Request

router = APIRouter()

@router.get("/parole/{id_musique}")
async def parole(id_musique: int, request: Request):

    connexion = None
    try:
        connexion = request.app.state.bd
        cursor = connexion.cursor()
        cursor.execute("""
            SELECT id_musique, titre, paroles
            FROM musiques
            WHERE id_musique = ?
        """, (id_musique,))
        row = cursor.fetchone()
        
        if row is None:
            raise HTTPException(status_code=404, detail="Chanson non trouvée")
        
        return {
            "id_musique": row[0],
            "titre": row[1],
            "lyrics": row[2] or "Paroles non disponible."
        }
    
    except Exception as e:
        print("Erreur :", e)
        raise HTTPException(status_code=500, detail="Aie Aie Aie")
