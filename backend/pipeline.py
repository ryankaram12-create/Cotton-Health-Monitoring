"""
Full AI Pipeline Orchestrator
Coordinates YOLO detection, U-Net segmentation, object extraction, and classification.
"""

import numpy as np

from models.yolo_detector import YoloDetector
from models.segmentor import Segmentor
from models.classifier import RealClassifier
from utils import decode_upload_image, resize_if_needed, crop_region


class Pipeline:
    def __init__(self):
        print("\n" + "=" * 60)
        print("  CottonAI Pipeline - Loading Models...")
        print("=" * 60)

        self.detector = YoloDetector()
        self.segmentor = Segmentor()
        self.classifier = RealClassifier()

        print("=" * 60)
        print("  All models loaded successfully!")
        print("=" * 60 + "\n")

    def run_yolo(self, image_bytes: bytes) -> dict:
        """Run YOLO detection only."""
        image = decode_upload_image(image_bytes)
        return self.detector.detect(image)

    def run_segmentation(self, image_bytes: bytes) -> dict:
        """Run segmentation only."""
        image = decode_upload_image(image_bytes)
        result = self.segmentor.segment(image)

        # Remove the raw mask (not JSON serializable) from the response
        result.pop("mask", None)
        return result

    def run_full_pipeline(self, plant_image_bytes: bytes, branch_image_bytes: bytes, bug_image_bytes: bytes = None) -> dict:
        """
        Run the complete analysis pipeline.

        1. YOLO detection on plant image → boll count, yield estimation
        2. U-Net segmentation on branch image → object regions
        3. Connected component extraction → individual crops
        4. Classification of each crop → disease/pest identification
        5. Aggregation → health report

        Returns complete results matching the frontend's expected format.
        """
        # ── Stage 1: YOLO Detection ──
        plant_image = decode_upload_image(plant_image_bytes)
        yolo_results = self.detector.detect(plant_image)

        # ── Stage 2: Segmentation ──
        branch_image = decode_upload_image(branch_image_bytes)
        seg_results = self.segmentor.segment(branch_image)

        # ── Stage 3: Already done in segmentor (extract_objects) ──
        objects = seg_results.get("objects", [])

        # ── Stage 4: Classification ──
        classifications = []
        for obj in objects:
            cropped = obj.get("cropped_img_raw")
            masked_cropped = obj.get("masked_cropped_img_raw")

            if cropped is None or cropped.size == 0 or masked_cropped is None or masked_cropped.size == 0:
                continue

            # Classify Boundary Image
            boundary_result = self.classifier.classify(cropped, obj["type"])
            
            classifications.append({
                "objectId": obj["id"],
                "type": obj["type"],
                "label": obj["label"],
                "boundary_img_url": obj.get("cropImage", ""),
                "masked_img_url": obj.get("maskedCropImage", ""),
                "prediction": boundary_result["prediction"],
                "confidence": boundary_result["confidence"],
            })

        # ── Stage 4.5: Explicit Bug Image Classification ──
        if bug_image_bytes:
            try:
                from utils import encode_image_to_base64
                bug_image = decode_upload_image(bug_image_bytes)
                # Removed resize_if_needed to match Leaf/Boll logic
                
                # Classify directly as pest
                bug_result = self.classifier.classify(bug_image, "pest")
                
                bug_b64 = encode_image_to_base64(bug_image)
                
                classifications.append({
                    "objectId": f"pest_manual_{len(classifications)}",
                    "type": "pest",
                    "label": "Manual Bug Upload",
                    "boundary_img_url": bug_b64,
                    "masked_img_url": bug_b64,
                    "prediction": bug_result["prediction"],
                    "confidence": bug_result["confidence"],
                })
            except Exception as e:
                print(f"[Warning] Failed to classify manual bug image: {e}")

        # ── Stage 5: Aggregation ──
        aggregation = self._aggregate(classifications)

        # Remove raw mask from response
        seg_results.pop("mask", None)
        
        # Clean up numpy arrays from objects to prevent JSON serialization errors
        for obj in seg_results.get("objects", []):
            obj.pop("cropped_img_raw", None)
            obj.pop("masked_cropped_img_raw", None)

        return {
            "yolo": yolo_results,
            "segmentation": seg_results,
            "classifications": classifications,
            "aggregation": aggregation,
        }

    def _aggregate(self, classifications: list) -> dict:
        """Aggregate classification results into a health summary report."""
        leaves = {"total": 0, "healthy": 0, "diseased": 0, "diseaseTypes": {}}
        bolls = {"total": 0, "healthy": 0, "damaged": 0, "rotten": 0}
        pests = {"total": 0, "species": {}}

        for cls in classifications:
            obj_type = cls["type"]
            prediction = cls.get("prediction", "Unknown")

            if obj_type == "leaf":
                leaves["total"] += 1
                if prediction == "Fresh Leaf":
                    leaves["healthy"] += 1
                else:
                    leaves["diseased"] += 1
                    leaves["diseaseTypes"][prediction] = \
                        leaves["diseaseTypes"].get(prediction, 0) + 1

            elif obj_type == "boll":
                bolls["total"] += 1
                if prediction == "Healthy Boll":
                    bolls["healthy"] += 1
                elif prediction == "Damaged Boll":
                    bolls["damaged"] += 1
                elif prediction == "Boll Rot":
                    bolls["rotten"] += 1

            elif obj_type == "pest":
                pests["total"] += 1
                pests["species"][prediction] = \
                    pests["species"].get(prediction, 0) + 1

        return {
            "leaves": leaves,
            "bolls": bolls,
            "pests": pests,
        }
