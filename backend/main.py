"""
CottonAI FastAPI Backend
Main application with API endpoints for the cotton crop health monitoring pipeline.
"""

import sys
import os

# Ensure backend directory is in path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
import uvicorn

from config import API_HOST, API_PORT, TEST_DSLR_DIR, TEST_BUGS_DIR
from pipeline import Pipeline


# ── Create App ──
app = FastAPI(
    title="CottonAI API",
    description="AI-Based Cotton Crop Health Monitoring and Yield Estimation",
    version="1.0.0",
)

# ── CORS ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Load Pipeline (models loaded once at startup) ──
pipeline = None


@app.on_event("startup")
async def startup():
    global pipeline
    try:
        pipeline = Pipeline()
    except Exception as e:
        print(f"\n[ERROR] Failed to load models: {e}")
        print("The server will start but model endpoints will return errors.\n")


# ── Health Check ──
@app.get("/api/health")
async def health_check():
    return {
        "status": "ok",
        "models_loaded": pipeline is not None,
        "message": "CottonAI Backend is running",
    }


# ── YOLO Detection Endpoint ──
@app.post("/api/analyze/yolo")
async def analyze_yolo(plant_image: UploadFile = File(...)):
    """
    Run YOLO cotton boll detection on a plant image.
    Returns: boll count, yield estimation, annotated image.
    """
    if pipeline is None:
        raise HTTPException(status_code=503, detail="Models not loaded")

    try:
        image_bytes = await plant_image.read()
        result = pipeline.run_yolo(image_bytes)
        return JSONResponse(content=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"YOLO detection failed: {str(e)}")


# ── Segmentation Endpoint ──
@app.post("/api/analyze/segment")
async def analyze_segment(branch_image: UploadFile = File(...)):
    """
    Run U-Net segmentation on a branch close-up image.
    Returns: colored segmentation mask, extracted objects.
    """
    if pipeline is None:
        raise HTTPException(status_code=503, detail="Models not loaded")

    try:
        image_bytes = await branch_image.read()
        result = pipeline.run_segmentation(image_bytes)
        return JSONResponse(content=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Segmentation failed: {str(e)}")


# ── Full Pipeline Endpoint ──
@app.post("/api/analyze/pipeline")
async def analyze_pipeline(
    plant_image: UploadFile = File(...),
    branch_image: UploadFile = File(...),
    bug_image: UploadFile = File(None),
):
    """
    Run the complete AI analysis pipeline.
    Accepts two images: plant (for YOLO) and branch (for segmentation + classification).
    Returns: full analysis report with all intermediate results.
    """
    if pipeline is None:
        raise HTTPException(status_code=503, detail="Models not loaded")

    try:
        plant_bytes = await plant_image.read()
        branch_bytes = await branch_image.read()
        bug_bytes = await bug_image.read() if bug_image else None

        result = pipeline.run_full_pipeline(plant_bytes, branch_bytes, bug_bytes)
        return JSONResponse(content=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Pipeline failed: {str(e)}")


# ── Test Data Endpoints ──
@app.get("/api/test-images")
async def list_test_images():
    """List available test images for the UI"""
    dslr_images = []
    if os.path.exists(TEST_DSLR_DIR):
        for f in os.listdir(TEST_DSLR_DIR):
            if f.lower().endswith(('.png', '.jpg', '.jpeg')):
                dslr_images.append(f)
                
    bugs_data = {}
    if os.path.exists(TEST_BUGS_DIR):
        for subfolder in os.listdir(TEST_BUGS_DIR):
            subpath = os.path.join(TEST_BUGS_DIR, subfolder)
            if os.path.isdir(subpath):
                bug_images = []
                for f in os.listdir(subpath):
                    if f.lower().endswith(('.png', '.jpg', '.jpeg')):
                        bug_images.append(f)
                if bug_images:
                    bugs_data[subfolder] = bug_images
                    
    return {
        "dslr_segmentation": sorted(dslr_images),
        "bugs": bugs_data
    }

@app.get("/api/test-images/{category}/{filename}")
async def get_test_image(category: str, filename: str):
    """Serve a test image file"""
    if category == "dslr_segmentation":
        filepath = os.path.join(TEST_DSLR_DIR, filename)
    else:
        # For bugs, category should match the subfolder name, e.g., "Mealy Bug"
        filepath = os.path.join(TEST_BUGS_DIR, category, filename)
        
    if os.path.exists(filepath):
        return FileResponse(filepath)
    raise HTTPException(status_code=404, detail="Image not found")


# ── Run Server ──
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=API_HOST,
        port=API_PORT,
        reload=False,
        log_level="info",
    )
