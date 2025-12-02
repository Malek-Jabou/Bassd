from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routers import (adhesion, ajouter_musique_liste, authentification, 
                        liste_musique, modification_profil, modifier_liste_lecture, 
                        retirer_musique_liste, telechargement_musique, utilisateur_courant,
                        album, recherche, ajout_musique_album, artiste, paroles)

from app.bd.connection import obtenir_connexion_bd
from redis import Redis
from pathlib import Path

# Obtenir chemin du repertoire de musique
dossier_mp3 = Path(__file__).parent.parent / "ressources_bd/fichiers_mp3"
dossier_png = Path(__file__).parent.parent / "ressources_bd/fichiers_png"

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.bd = obtenir_connexion_bd()
    app.state.redis = Redis(host='localhost', port=6379)

    yield

    app.state.redis.close()
    app.state.bd.close()

app = FastAPI(lifespan=lifespan)

app.mount("/fichiers_mp3", StaticFiles(directory=dossier_mp3))
app.mount("/fichiers_png", StaticFiles(directory=dossier_png))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],
)

app.include_router(authentification.router)
app.include_router(adhesion.router)
app.include_router(modification_profil.router)
app.include_router(utilisateur_courant.router)
app.include_router(ajout_musique_album.router)
app.include_router(telechargement_musique.router)
app.include_router(liste_musique.router)
app.include_router(modifier_liste_lecture.router)
app.include_router(ajouter_musique_liste.router)
app.include_router(retirer_musique_liste.router)
app.include_router(album.router)
app.include_router(recherche.router)
app.include_router(artiste.router)
app.include_router(paroles.router)
