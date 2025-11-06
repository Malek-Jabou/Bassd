from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import telechargement_musique
from api import authentification, adhesion, modification_profil, utilisateur_courant

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],  # ton frontend
    allow_credentials="include",
    allow_methods=["*"],  # autorise toutes les méthodes (GET, POST, etc.)
    allow_headers=["*"],  # autorise tous les headers
)

app.include_router(authentification.router)
app.include_router(adhesion.router)
app.include_router(modification_profil.router)
app.include_router(utilisateur_courant.router)

app.include_router(telechargement_musique.router)


