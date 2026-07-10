"""
Object Classifiers
Mock classifiers structured for easy replacement with real VGG16 models.
"""

import random
import numpy as np
import cv2
import os
import traceback
from PIL import Image

import tensorflow as tf
from tensorflow.keras.preprocessing import image as keras_image
from tensorflow.keras.applications.efficientnet import preprocess_input as eff_base_preprocess
from tensorflow.keras.applications.vgg16 import preprocess_input as vgg_base_preprocess

# Note: Custom Lambda layer registration required for the Keras model
@tf.keras.utils.register_keras_serializable(package="Custom", name="preprocess_input")
def preprocess_input(x):
    return eff_base_preprocess(x)


# ── Leaf Classifier ──

LEAF_CLASSES = [
    "Fresh Leaf",
    "Leaf Spot Bacterial Blight",
    "Leaf Reddening",
    "Yellowish Leaf",
]

LEAF_DISTRIBUTIONS = {
    "Fresh Leaf": 0.65,
    "Leaf Spot Bacterial Blight": 0.15,
    "Leaf Reddening": 0.05,
    "Yellowish Leaf": 0.15,
}


# ── Boll Classifier ──

BOLL_CLASSES = [
    "Boll Rot",
    "Damaged Boll",
    "Healthy Boll",
]

BOLL_DISTRIBUTIONS = {
    "Healthy Boll": 0.70,
    "Damaged Boll": 0.20,
    "Boll Rot": 0.10,
}


# ── Pest Classifier ──

PEST_CLASSES = [
    "Mealy Bug",
    "Red Cotton Bug",
]

PEST_DISTRIBUTIONS = {
    "Mealy Bug": 0.55,
    "Red Cotton Bug": 0.45,
}


class RealClassifier:
    """
    Real classifier that uses TensorFlow/Keras models.
    """
    def __init__(self):
        print("\n[Classifier] Loading real classification models...")
        model_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "..", "model")
        
        leaf_path = os.path.join(model_dir, "efficientnetb1_leaf_classifier.keras")
        pest_path = os.path.join(model_dir, "vgg16_finetuned_pests_classifier.keras")
        boll_path = os.path.join(model_dir, "cotton_ball_model.keras")
        
        try:
            # Leaf and Boll use EfficientNet preprocessing
            # using safe_mode=False to allow lambda deserialization
            self.leaf_model = tf.keras.models.load_model(leaf_path, custom_objects={'preprocess_input': preprocess_input}, safe_mode=False)
            self.boll_model = tf.keras.models.load_model(boll_path, custom_objects={'preprocess_input': preprocess_input}, safe_mode=False)
            
            # Pest uses VGG16 preprocessing. 
            self.pest_model = tf.keras.models.load_model(pest_path, custom_objects={'preprocess_input': vgg_base_preprocess}, safe_mode=False)
            
            print("[Classifier] Real classification models loaded successfully!")
        except Exception as e:
            print(f"[Classifier] Failed to load models: {e}")
            traceback.print_exc()
            self.leaf_model = None
            self.pest_model = None
            self.boll_model = None

    def classify_leaf(self, crop_image: np.ndarray) -> dict:
        if not self.leaf_model:
            return {"prediction": "Fresh Leaf", "confidence": 0.8}
        preprocessed = self._preprocess(crop_image, (224, 224))
        prediction = self.leaf_model.predict(preprocessed, verbose=0)
        class_idx = np.argmax(prediction[0])
        return {
            "prediction": LEAF_CLASSES[class_idx % len(LEAF_CLASSES)],
            "confidence": float(prediction[0][class_idx]),
        }

    def classify_boll(self, crop_image: np.ndarray) -> dict:
        if not self.boll_model:
            return {"prediction": "Healthy Boll", "confidence": 0.8}
        preprocessed = self._preprocess(crop_image, (224, 224))
        prediction = self.boll_model.predict(preprocessed, verbose=0)
        class_idx = np.argmax(prediction[0])
        return {
            "prediction": BOLL_CLASSES[class_idx % len(BOLL_CLASSES)],
            "confidence": float(prediction[0][class_idx]),
        }

    def classify_pest(self, crop_image: np.ndarray) -> dict:
        if not self.pest_model:
            return {"prediction": "Mealy Bug", "confidence": 0.8}
        preprocessed = self._preprocess(crop_image, (224, 224))
        prediction = self.pest_model.predict(preprocessed, verbose=0)
        class_idx = np.argmax(prediction[0])
        return {
            "prediction": PEST_CLASSES[class_idx % len(PEST_CLASSES)],
            "confidence": float(prediction[0][class_idx]),
        }

    def classify(self, crop_image: np.ndarray, object_type: str) -> dict:
        if object_type == "leaf":
            return self.classify_leaf(crop_image)
        elif object_type == "boll":
            return self.classify_boll(crop_image)
        elif object_type == "pest":
            return self.classify_pest(crop_image)
        else:
            return {"prediction": "Unknown", "confidence": 0.0}

    def _preprocess(self, image: np.ndarray, target_size: tuple) -> np.ndarray:
        # Perfectly mirror Colab pipeline:
        
        # 1. Ensure RGB format (cv2 defaults to BGR)
        rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        
        # 2. Convert to PIL Image to exactly match image.load_img behavior
        pil_img = Image.fromarray(rgb)
        
        # 3. Resize using PIL
        pil_img = pil_img.resize(target_size)
        
        # 4. image.img_to_array (creates float32 numpy array, no 1/255.0 scaling)
        img_array = keras_image.img_to_array(pil_img)
        
        # 5. Expand batch dimension -> (1, 224, 224, 3)
        return np.expand_dims(img_array, axis=0)
