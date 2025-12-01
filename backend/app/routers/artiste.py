from fastapi import APIRouter, Request, HTTPException

router = APIRouter(prefix="/artiste")

@router.get("/{id_artiste}/obtenir_artiste/")
def obtenir_artiste(id_artiste: int, request: Request):
    try:
        connexion = request.app.state.bd
        curseur = connexion.cursor()

        # 1) Infos de base sur l'artiste (utilisateurs + profils)
        curseur.execute("""
            SELECT
                u.nom_utilisateur,
                p.biographie,
                p.pays
            FROM utilisateurs u
            LEFT JOIN profils p ON p.id_utilisateur = u.id_utilisateur
            WHERE u.id_utilisateur = ? AND u.role = 'artiste'
        """, (id_artiste,))
        artiste = curseur.fetchone()

        if not artiste:
            raise HTTPException(status_code=404, detail="Artiste introuvable")

        nom_utilisateur = artiste[0]
        biographie = artiste[1]
        pays = artiste[2]

        # 2) Albums associés via la table artistes_albums
        curseur.execute("""
            SELECT
                a.id_album,
                a.titre,
                a.type,
                a.date_publication,
                a.chemin_image
            FROM artistes_albums aa
            JOIN albums a ON aa.id_album = a.id_album
            WHERE aa.id_artiste = ?
            ORDER BY a.date_publication DESC
        """, (id_artiste,))
        albums_rows = curseur.fetchall()

        albums = [
            {
                "id_album": row[0],
                "titre": row[1],
                "type": row[2],
                "date_publication": row[3],
                "chemin_image": row[4],
            }
            for row in albums_rows
        ]

        return {
            "id_artiste": id_artiste,
            "nom_utilisateur": nom_utilisateur,
            "biographie": biographie,
            "pays": pays,
            "albums": albums,
        }

    except HTTPException:
        raise
    except Exception as e:
        print("Erreur obtenir_artiste:", e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")
from fastapi import APIRouter, HTTPException, Request

router = APIRouter(
    prefix="/artiste"
)

@router.get("/id/{nom_artiste}")
async def obtenir_id_artiste(nom_artiste: str, request: Request):
    connexion = None
    try:
        connexion = request.app.state.bd
        cursor = connexion.cursor()
        cursor.execute("""
            SELECT id_utilisateur
            FROM utilisateurs
            WHERE LOWER(nom_utilisateur) = LOWER(?);
        """, (nom_artiste, ))
        artiste = cursor.fetchone()
        if not artiste:
            return {"ok": True, "artiste": None}
        id_artiste = artiste[0]  
        print(id_artiste)
        return {"ok": True, "artiste": id_artiste}
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Erreur interne du serveur")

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