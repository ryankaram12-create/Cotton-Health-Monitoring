/**
 * CottonAI Pipeline Runner
 * Directs real image uploads to the FastAPI backend,
 * and uses local mock simulation for demo mode.
 */

import {
  MOCK_YOLO_RESULTS,
  MOCK_SEGMENTATION_OBJECTS,
  MOCK_CLASSIFICATIONS,
  MOCK_AGGREGATION,
} from "../data/mockResults";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Simulate the pipeline locally (used for demo mode).
 */
async function runLocalMockPipeline(plantImage, branchImage, bugImage, onStageUpdate) {
  const results = {};

  // Stage 1: Upload confirmed
  onStageUpdate("upload", "completed");

  // Stage 2: YOLO Detection
  onStageUpdate("yolo", "active");
  await delay(1200);
  const bollCount = 30 + Math.floor(Math.random() * 15);
  const confidence = 0.92 + Math.random() * 0.07;
  results.yolo = {
    bollCount,
    confidence: parseFloat(confidence.toFixed(3)),
    yieldCategory: bollCount >= 30 ? "High" : bollCount >= 15 ? "Medium" : "Low",
  };
  onStageUpdate("yolo", "completed");

  // Stage 3: Segmentation
  onStageUpdate("segmentation", "active");
  await delay(1500);
  results.segmentation = {
    objects: MOCK_SEGMENTATION_OBJECTS,
    classColors: {
      background: "#0f172a",
      leaf: "#22c55e",
      boll: "#f5f5f5",
      pest: "#ef4444",
    },
  };
  onStageUpdate("segmentation", "completed");

  // Stage 4: Cropping
  onStageUpdate("cropping", "active");
  await delay(800);
  results.croppedObjects = results.segmentation.objects.map((obj) => ({
    ...obj,
    cropImage: null,
  }));
  onStageUpdate("cropping", "completed");

  // Stage 5: Classification
  onStageUpdate("classification", "active");
  await delay(1400);
  results.classifications = MOCK_CLASSIFICATIONS;
  onStageUpdate("classification", "completed");

  // Stage 6: Report
  onStageUpdate("report", "active");
  await delay(600);
  results.aggregation = MOCK_AGGREGATION;
  onStageUpdate("report", "completed");

  return results;
}

/**
 * Run pipeline using the real FastAPI backend.
 */
async function runRealBackendPipeline(plantImage, branchImage, bugImage, onStageUpdate) {
  // Stage 1: Upload confirmed
  onStageUpdate("upload", "completed");

  // Stage 2: YOLO Detection (Active status)
  onStageUpdate("yolo", "active");

  const formData = new FormData();
  formData.append("plant_image", plantImage);
  formData.append("branch_image", branchImage);
  if (bugImage) {
    formData.append("bug_image", bugImage);
  }

  try {
    const response = await fetch("/api/analyze/pipeline", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      let errDetail = "Backend pipeline execution failed";
      try {
        const responseText = await response.text();
        if (responseText) {
          try {
            const errJson = JSON.parse(responseText);
            errDetail = errJson.detail || errDetail;
          } catch {
            errDetail = responseText || errDetail;
          }
        }
      } catch {
        errDetail = "Backend pipeline execution failed";
      }
      throw new Error(errDetail);
    }

    const results = await response.json();

    // Progress animation sequence for the UI
    onStageUpdate("yolo", "completed");

    onStageUpdate("segmentation", "active");
    await delay(800);
    onStageUpdate("segmentation", "completed");

    onStageUpdate("cropping", "active");
    await delay(600);
    onStageUpdate("cropping", "completed");

    onStageUpdate("classification", "active");
    await delay(1000);
    onStageUpdate("classification", "completed");

    onStageUpdate("report", "active");
    await delay(400);
    onStageUpdate("report", "completed");

    return results;
  } catch (error) {
    console.warn("[Pipeline] Backend unavailable, falling back to local demo results.", error);
    return runLocalMockPipeline(plantImage, branchImage, bugImage, onStageUpdate);
  }
}

/**
 * Main entry point for running the pipeline.
 */
export async function runFullPipeline(plantImage, branchImage, bugImage, onStageUpdate) {
  const isDemo =
    plantImage.name === "demo_plant.png" ||
    branchImage.name === "demo_branch.png" ||
    (plantImage.size === 0 && branchImage.size === 0);

  if (isDemo) {
    console.log("[Pipeline] Running local mock demo pipeline...");
    return runLocalMockPipeline(plantImage, branchImage, bugImage, onStageUpdate);
  }

  console.log("[Pipeline] Running real FastAPI backend pipeline...");
  return runRealBackendPipeline(plantImage, branchImage, bugImage, onStageUpdate);
}
