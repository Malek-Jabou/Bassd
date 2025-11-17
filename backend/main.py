from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from connection import obtenir_connexion_bd
from redis import Redis
from pathlib import Path

from api import telechargement_musique, liste_musique, modifier_liste_lecture, ajouter_musique_liste, retirer_musique_liste
from api import authentification, adhesion, modification_profil, utilisateur_courant


# Obtenir chemin du repertoire de musique
dossier_mp3 = Path(__file__).parent.parent / "ressources_bd/fichiers_mp3"
dossier_png = Path(__file__).parent.parent / "ressources_bd/fichiers_png"

app = FastAPI()
app.mount("/fichiers_mp3", StaticFiles(directory=dossier_mp3))
app.mount("/fichiers_png", StaticFiles(directory=dossier_png))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],  
    allow_credentials="include",
    allow_methods=["*"],  
    allow_headers=["*"],
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.bd = obtenir_connexion_bd()
    app.state.redis = Redis(host='localhost', port=6379)
    
    yield

    app.state.redis.close()
    app.state.bd.close()

app = FastAPI(lifespan=lifespan)

app.include_router(authentification.router)
app.include_router(adhesion.router)
app.include_router(modification_profil.router)
app.include_router(utilisateur_courant.router)

app.include_router(telechargement_musique.router)
app.include_router(liste_musique.router)
app.include_router(modifier_liste_lecture.router)
app.include_router(ajouter_musique_liste.router)
app.include_router(retirer_musique_liste.router)
