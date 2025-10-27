from fastapi import APIRouter

router = APIRouter(
    prefix="/authentifier" 
)

@router.get("/")
def verifier_information_authentification():
    return 1
