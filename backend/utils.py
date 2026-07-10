"""
Image Processing Utilities
Encoding, decoding, resizing helpers.
"""

import base64
import io
import cv2
import numpy as np
from PIL import Image

from config import SEG_COLORS, MAX_IMAGE_SIZE


def decode_upload_image(file_bytes: bytes) -> np.ndarray:
    """Decode uploaded file bytes into an OpenCV BGR image."""
    nparr = np.frombuffer(file_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Could not decode image")
    return img


def resize_if_needed(image: np.ndarray, max_size: int = MAX_IMAGE_SIZE) -> np.ndarray:
    """Resize image if any dimension exceeds max_size, preserving aspect ratio."""
    h, w = image.shape[:2]
    if max(h, w) <= max_size:
        return image
    scale = max_size / max(h, w)
    new_w, new_h = int(w * scale), int(h * scale)
    return cv2.resize(image, (new_w, new_h), interpolation=cv2.INTER_AREA)


def encode_image_to_base64(image: np.ndarray, format: str = ".png") -> str:
    """Encode an OpenCV image to a base64 data URL string."""
    success, buffer = cv2.imencode(format, image)
    if not success:
        raise ValueError("Could not encode image")
    b64 = base64.b64encode(buffer).decode("utf-8")
    mime = "image/png" if format == ".png" else "image/jpeg"
    return f"data:{mime};base64,{b64}"


def mask_to_colored(mask: np.ndarray, class_map: dict) -> np.ndarray:
    """
    Convert a class-index segmentation mask to a colored RGB image.
    mask: (H, W) with integer class indices
    Returns: (H, W, 3) BGR image
    """
    h, w = mask.shape[:2]
    colored = np.zeros((h, w, 3), dtype=np.uint8)

    for class_idx, class_name in class_map.items():
        color = SEG_COLORS.get(class_name, (128, 128, 128))
        # OpenCV uses BGR, our colors are RGB
        bgr_color = (color[2], color[1], color[0])
        colored[mask == class_idx] = bgr_color

    return colored


def overlay_mask(original: np.ndarray, colored_mask: np.ndarray, alpha: float = 0.5) -> np.ndarray:
    """Overlay a colored segmentation mask on the original image."""
    # Resize mask to match original if needed
    if original.shape[:2] != colored_mask.shape[:2]:
        colored_mask = cv2.resize(colored_mask, (original.shape[1], original.shape[0]),
                                   interpolation=cv2.INTER_NEAREST)
    return cv2.addWeighted(original, 1 - alpha, colored_mask, alpha, 0)


def crop_region(image: np.ndarray, bbox: dict) -> np.ndarray:
    """Crop a bounding box region from an image."""
    x, y, w, h = bbox["x"], bbox["y"], bbox["width"], bbox["height"]
    # Clamp to image bounds
    ih, iw = image.shape[:2]
    x1 = max(0, int(x))
    y1 = max(0, int(y))
    x2 = min(iw, int(x + w))
    y2 = min(ih, int(y + h))
    return image[y1:y2, x1:x2]
