from fastapi import FastAPI
from api import authentification, adhesion

app = FastAPI()

app.include_router(authentification.router)
app.include_router(adhesion.router)


