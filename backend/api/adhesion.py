from fastapi import APIRouter

router = APIRouter(
    prefix="/adherer" 
)

@router.post("/")
def envoyer_courriel_confirmation():
    return {"message": "ok"}

