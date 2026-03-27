from fastapi import APIRouter
from backend.services.ml_service import predict_cluster   

router = APIRouter()

@router.post("/predict")
def predict(user: dict):
    return predict_cluster(user)
