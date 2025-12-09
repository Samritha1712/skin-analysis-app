import os
from datetime import datetime

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "static", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

def save_upload_file(filename: str, contents: bytes) -> str:
    ts = datetime.utcnow().strftime("%Y%m%d%H%M%S%f")
    basename = f"{ts}_{os.path.basename(filename)}"
    path = os.path.join(UPLOAD_DIR, basename)
    with open(path, "wb") as f:
        f.write(contents)
    return path
