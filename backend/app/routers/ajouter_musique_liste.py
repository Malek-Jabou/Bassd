from fastapi import APIRouter, HTTPException, Request

router = APIRouter(
    prefix="/liste"
)

@router.post("/{id_liste}/ajouter_musique/{id_musique}")
async def ajout_musique_liste(id_liste: int, id_musique: int, request: Request):
    connexion = None
    
    try:
        connexion = request.app.state.bd
        cursor = connexion .cursor()
        cursor.execute("""
            INSERT INTO listes_musiques (id_liste_lecture, id_musique)
            VALUES (?, ?)
        """, (id_liste, id_musique))
        connexion .commit()
        return {"ok": True, "message": "Musique ajoutée à la liste"}
    
    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
