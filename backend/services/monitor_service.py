import psutil

def get_system_data():
    cpu = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory().percent

    # Approximation for demo (since we don't track real files yet)
    file_size = int((cpu + memory) * 5)

    return {
        "file_size": file_size,
        "cpu_usage": int(cpu),
        "memory_usage": int(memory)
    }