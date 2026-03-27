from threading import Thread
import time
from backend.utils.retrain import retrain
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routes
from backend.routes.predict import router as predict_router
from backend.routes.malware import router as malware_router
from backend.routes.monitor import router as monitor_router   # ✅ NEW

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(predict_router)
app.include_router(malware_router)
app.include_router(monitor_router)   # ✅ NEW

# Home route
@app.get("/")
def home():
    return {"message": "Backend is running 🚀"}

def retrain_loop():
    while True:
        retrain()
        time.sleep(300)

@app.on_event("startup")
def start_training():
    Thread(target=retrain_loop, daemon=True).start()