"""
U-Net Semantic Segmentation + Connected Component Analysis
Segments branch images into leaf, boll, pest regions and extracts individual objects.
"""

import numpy as np
import cv2
import tensorflow as tf

from config import (
    UNET_MODEL_PATH, SEG_CLASSES, SEG_COLORS,
    MIN_COMPONENT_AREA, MAX_COMPONENTS_PER_CLASS,
)
from utils import encode_image_to_base64, mask_to_colored, overlay_mask, crop_region


class Segmentor:
    def __init__(self):
        print(f"[U-Net] Loading model from: {UNET_MODEL_PATH}")
        self.model = tf.keras.models.load_model(UNET_MODEL_PATH, compile=False)
        self.input_shape = self.model.input_shape  # e.g. (None, 256, 256, 3)
        self.input_size = (self.input_shape[1], self.input_shape[2])  # (H, W)
        self.num_classes = self.model.output_shape[-1] if len(self.model.output_shape) > 3 else len(SEG_CLASSES)
        print(f"[U-Net] Model loaded. Input size: {self.input_size}, Classes: {self.num_classes}")

    def segment(self, image: np.ndarray) -> dict:
        """
        Run segmentation on a branch close-up image.

        Returns:
            dict with keys:
                - mask: np.ndarray (H, W) with class indices
                - coloredMask: base64 data URL of colored mask
                - overlayImage: base64 data URL of mask overlaid on original
                - objects: list of extracted object dicts
                - classColors: dict mapping class name → hex color
        """
        h, w = image.shape[:2]

        # Preprocess for model
        input_img = self._preprocess(image)

        # Run inference
        prediction = self.model.predict(input_img, verbose=0)

        # Post-process to get class mask
        mask = self._postprocess(prediction, (h, w))

        # Create colored visualization
        colored = mask_to_colored(mask, SEG_CLASSES)
        overlay = overlay_mask(image, colored, alpha=0.45)

        # Extract objects via connected component analysis
        objects = self._extract_objects(mask, image)

        # Encode images
        colored_b64 = encode_image_to_base64(colored)
        overlay_b64 = encode_image_to_base64(overlay)

        class_colors = {
            name: "#{:02x}{:02x}{:02x}".format(*SEG_COLORS[name])
            for name in SEG_COLORS
        }

        return {
            "mask": mask,
            "coloredMask": colored_b64,
            "overlayImage": overlay_b64,
            "objects": objects,
            "classColors": class_colors,
        }

    def _preprocess(self, image: np.ndarray) -> np.ndarray:
        """Preprocess image for U-Net input."""
        # Convert BGR to RGB
        rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        # Resize to model input size
        resized = cv2.resize(rgb, (self.input_size[1], self.input_size[0]),
                              interpolation=cv2.INTER_LINEAR)

        # Normalize to [0, 1]
        normalized = resized.astype(np.float32) / 255.0

        # Add batch dimension
        return np.expand_dims(normalized, axis=0)

    def _postprocess(self, prediction: np.ndarray, original_size: tuple) -> np.ndarray:
        """
        Convert model output to a class-index mask at original resolution.
        prediction shape: (1, H, W, C) or (1, H, W)
        """
        pred = prediction[0]  # Remove batch dim

        if len(pred.shape) == 3 and pred.shape[-1] > 1:
            # Multi-class: take argmax
            mask = np.argmax(pred, axis=-1).astype(np.uint8)
        elif len(pred.shape) == 3 and pred.shape[-1] == 1:
            # Binary: threshold
            mask = (pred[:, :, 0] > 0.5).astype(np.uint8)
        else:
            # Already a 2D mask
            mask = (pred > 0.5).astype(np.uint8)

        # Resize to original image size
        h, w = original_size
        mask = cv2.resize(mask, (w, h), interpolation=cv2.INTER_NEAREST)

        return mask

    def _extract_objects(self, mask: np.ndarray, original_image: np.ndarray) -> list:
        """
        Extract individual objects from the segmentation mask using
        connected component analysis.
        """
        objects = []
        counters = {}  # Track count per type for labeling

        for class_idx, class_name in SEG_CLASSES.items():
            if class_name == "background":
                continue

            # Create binary mask for this class
            class_mask = (mask == class_idx).astype(np.uint8) * 255

            # Morphological cleanup
            kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
            class_mask = cv2.morphologyEx(class_mask, cv2.MORPH_OPEN, kernel)
            class_mask = cv2.morphologyEx(class_mask, cv2.MORPH_CLOSE, kernel)

            # Find connected components
            num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(
                class_mask, connectivity=8
            )

            count = 0
            for i in range(1, num_labels):  # Skip background (label 0)
                area = stats[i, cv2.CC_STAT_AREA]
                if area < MIN_COMPONENT_AREA:
                    continue
                if count >= MAX_COMPONENTS_PER_CLASS:
                    break

                x = int(stats[i, cv2.CC_STAT_LEFT].item())
                y = int(stats[i, cv2.CC_STAT_TOP].item())
                w = int(stats[i, cv2.CC_STAT_WIDTH].item())
                h = int(stats[i, cv2.CC_STAT_HEIGHT].item())

                count += 1
                counters[class_name] = counters.get(class_name, 0) + 1
                label = f"{class_name.capitalize()} #{counters[class_name]}"

                # Create a mask for this specific component
                component_mask = (labels == i).astype(np.uint8)

                # Crop the region and the mask
                bbox = {"x": x, "y": y, "width": w, "height": h}
                cropped = crop_region(original_image, bbox)
                cropped_mask = crop_region(component_mask, bbox)

                # Create masked image (black background)
                cropped_mask_3d = np.stack([cropped_mask]*3, axis=-1)
                masked_cropped = cropped * cropped_mask_3d

                # Encode crops
                crop_b64 = ""
                masked_crop_b64 = ""
                if cropped.size > 0:
                    crop_b64 = encode_image_to_base64(cropped)
                    masked_crop_b64 = encode_image_to_base64(masked_cropped)

                objects.append({
                    "id": len(objects) + 1,
                    "type": class_name,
                    "label": label,
                    "bbox": bbox,
                    "area": int(area.item()),
                    "cropImage": crop_b64,
                    "maskedCropImage": masked_crop_b64,
                    "cropped_img_raw": cropped,
                    "masked_cropped_img_raw": masked_cropped,
                })

        return objects
