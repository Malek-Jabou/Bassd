from fastapi import APIRouter

router = APIRouter(
    prefix="/adherer" 
)

@router.get("/")
def envoyer_courriel_confirmation():
    print("1")

