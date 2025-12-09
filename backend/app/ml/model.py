# Placeholder for a CNN model architecture.
# In production, load your trained model here.
class MockSkinTypeModel:
    def predict(self, image_array):
        # Placeholder: returns random scores.
        import random
        labels = ["oily", "dry", "combination", "normal", "sensitive"]
        scores = [random.random() for _ in labels]
        s = sum(scores)
        scores = [x/s for x in scores]
        return dict(zip(labels, scores))

model = MockSkinTypeModel()
