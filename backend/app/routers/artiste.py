from fastapi import APIRouter, HTTPException, Request

router = APIRouter(
    prefix="/artiste"
)

@router.get("/obtenir_tous")
async def obtenir_tout_les_artistes(request: Request):
    connexion = None
    
    try:
        connexion = request.app.state.bd
        cursor = connexion.cursor()
        cursor.execute("""
            SELECT nom_utilisateur from utilisateurs WHERE role = 'artiste';
        """, ())
        artistes = cursor.fetchall() 
        liste_artistes = [row[0].lower() for row in artistes]
        return {"ok": True, "artistes": liste_artistes}
    
    except Exception:
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")