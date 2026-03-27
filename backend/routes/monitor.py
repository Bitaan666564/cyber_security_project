from fastapi import APIRouter
import psutil

router = APIRouter()

@router.get("/monitor")
def monitor():
    cpu = psutil.cpu_percent()
    memory = psutil.virtual_memory().percent

    processes = []
    for p in psutil.process_iter(['pid','name','cpu_percent','memory_percent']):
        try:
            processes.append({
                "pid": p.info["pid"],
                "name": p.info["name"],
                "cpu": p.info["cpu_percent"],
                "memory": p.info["memory_percent"]
            })
        except:
            pass

    return {
        "cpu_usage": cpu,
        "memory_usage": memory,
        "processes": processes
    }