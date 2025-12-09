from .model import model
from .preprocessing import preprocess_image

def run_inference(image_bytes: bytes):
    arr = preprocess_image(image_bytes)
    scores = model.predict(arr)
    skin_type = max(scores, key=scores.get)
    return skin_type, scores
