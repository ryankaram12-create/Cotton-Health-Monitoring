"""
CottonAI Backend Configuration
Paths, constants, and model settings.
"""

import os

# ── Paths ──
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(BASE_DIR)
MODEL_DIR = os.path.join(PROJECT_DIR, "model")

YOLO_MODEL_PATH = os.path.join(MODEL_DIR, "best (1).pt")
UNET_MODEL_PATH = os.path.join(MODEL_DIR, "best_unet (2).keras")

# ── Test Data ──
TEST_DSLR_DIR = r"C:\Users\acer\Desktop\Deep Learning\Cotton_Project\data\DSLR Segmentation\images"
TEST_BUGS_DIR = r"C:\Users\acer\Desktop\Bugs"

# ── Segmentation Class Mapping ──
# Adjust if your U-Net uses a different class order
SEG_CLASSES = {
    0: "background",
    1: "leaf",
    2: "boll",
    3: "pest",
}

SEG_COLORS = {
    "background": (15, 23, 42),       # Dark slate
    "leaf":       (34, 197, 94),       # Green
    "boll":       (245, 245, 240),     # White
    "pest":       (239, 68, 68),       # Red
}

# ── Connected Component Analysis ──
MIN_COMPONENT_AREA = 2000   # Minimum pixel area to keep a detected region (increased to filter small objects)
MAX_COMPONENTS_PER_CLASS = 20  # Cap per class to avoid noise

# ── YOLO ──
YOLO_CONFIDENCE_THRESHOLD = 0.25
YOLO_IOU_THRESHOLD = 0.45

# ── Image Processing ──
MAX_IMAGE_SIZE = 1024  # Max dimension for input images (resize if larger)

# ── Server ──
API_HOST = "0.0.0.0"
API_PORT = 8000
