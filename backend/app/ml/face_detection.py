import cv2
import numpy as np

def detect_face(image_bytes: bytes) -> bool:
    # Simple mock using OpenCV: try to decode image, always return True if decodable
    file_bytes = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)
    if img is None:
        return False
    # Real implementation would run a classifier here.
    return True
