"""
YOLO Cotton Boll Detector
Uses ultralytics YOLO to detect cotton bolls in plant images.
"""

import numpy as np
import cv2
from ultralytics import YOLO

from config import YOLO_MODEL_PATH, YOLO_CONFIDENCE_THRESHOLD, YOLO_IOU_THRESHOLD
from utils import encode_image_to_base64


class YoloDetector:
    def __init__(self):
        print(f"[YOLO] Loading model from: {YOLO_MODEL_PATH}")
        self.model = YOLO(YOLO_MODEL_PATH)
        print("[YOLO] Model loaded successfully")

    def detect(self, image: np.ndarray) -> dict:
        """
        Run YOLO detection on a plant image.

        Returns:
            dict with keys:
                - bollCount: int
                - confidence: float (average confidence)
                - yieldCategory: str ("Low" | "Medium" | "High")
                - detections: list of detection dicts
                - annotatedImage: base64 data URL
        """
        # Run inference
        results = self.model.predict(
            source=image,
            conf=YOLO_CONFIDENCE_THRESHOLD,
            iou=YOLO_IOU_THRESHOLD,
            verbose=False,
        )

        detections = []
        confidences = []

        if results and len(results) > 0:
            result = results[0]
            boxes = result.boxes

            if boxes is not None and len(boxes) > 0:
                for box in boxes:
                    # Get bounding box coordinates (xyxy format)
                    coords = box.xyxy[0].cpu().tolist()
                    x1, y1, x2, y2 = coords[0], coords[1], coords[2], coords[3]
                    conf = float(box.conf[0].cpu().item())
                    cls = int(box.cls[0].cpu().item())

                    detections.append({
                        "x": x1,
                        "y": y1,
                        "width": x2 - x1,
                        "height": y2 - y1,
                        "confidence": conf,
                        "class": cls,
                        "label": result.names.get(cls, "boll") if hasattr(result, 'names') else "boll",
                        "type": "boll",
                    })
                    confidences.append(conf)

        boll_count = len(detections)
        avg_confidence = float(np.mean(confidences)) if confidences else 0.0

        # Generate annotated image
        annotated = self._draw_annotations(image.copy(), detections)
        annotated_b64 = encode_image_to_base64(annotated)

        # Yield category
        if boll_count >= 30:
            yield_category = "High"
        elif boll_count >= 15:
            yield_category = "Medium"
        else:
            yield_category = "Low"

        return {
            "bollCount": boll_count,
            "confidence": round(avg_confidence, 3),
            "yieldCategory": yield_category,
            "detections": detections,
            "annotatedImage": annotated_b64,
        }

    def _draw_annotations(self, image: np.ndarray, detections: list) -> np.ndarray:
        """Draw bounding boxes and labels on the image."""
        for det in detections:
            x, y, w, h = int(det["x"]), int(det["y"]), int(det["width"]), int(det["height"])
            conf = det["confidence"]
            label = det.get("label", "boll")

            # Box color (green for bolls)
            color = (94, 197, 34)  # BGR green

            # Draw filled semi-transparent rectangle
            overlay = image.copy()
            cv2.rectangle(overlay, (x, y), (x + w, y + h), color, -1)
            cv2.addWeighted(overlay, 0.15, image, 0.85, 0, image)

            # Draw border
            cv2.rectangle(image, (x, y), (x + w, y + h), color, 2)

            # Draw label
            text = f"{label} {conf:.0%}"
            (tw, th), _ = cv2.getTextSize(text, cv2.FONT_HERSHEY_SIMPLEX, 0.45, 1)
            cv2.rectangle(image, (x, y - th - 8), (x + tw + 8, y), color, -1)
            cv2.putText(image, text, (x + 4, y - 4),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 1, cv2.LINE_AA)

        return image
