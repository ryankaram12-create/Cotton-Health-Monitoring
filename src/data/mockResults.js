/**
 * Mock Results Data
 * Matches the exact response format the FastAPI backend will return.
 */

export const MOCK_YOLO_RESULTS = {
  bollCount: 37,
  confidence: 0.96,
  yieldCategory: "High",
  detections: [], // Will be populated dynamically based on uploaded image
};

export const MOCK_SEGMENTATION_OBJECTS = [
  { id: 1, type: "leaf", label: "Leaf #1", bbox: { x: 20, y: 30, width: 90, height: 70 } },
  { id: 2, type: "leaf", label: "Leaf #2", bbox: { x: 130, y: 50, width: 85, height: 65 } },
  { id: 3, type: "leaf", label: "Leaf #3", bbox: { x: 240, y: 25, width: 95, height: 75 } },
  { id: 4, type: "leaf", label: "Leaf #4", bbox: { x: 45, y: 130, width: 80, height: 60 } },
  { id: 5, type: "leaf", label: "Leaf #5", bbox: { x: 160, y: 140, width: 88, height: 68 } },
  { id: 6, type: "leaf", label: "Leaf #6", bbox: { x: 270, y: 120, width: 78, height: 62 } },
  { id: 7, type: "leaf", label: "Leaf #7", bbox: { x: 55, y: 230, width: 92, height: 72 } },
  { id: 8, type: "leaf", label: "Leaf #8", bbox: { x: 180, y: 240, width: 82, height: 64 } },
  { id: 9, type: "leaf", label: "Leaf #9", bbox: { x: 300, y: 220, width: 75, height: 58 } },
  { id: 10, type: "leaf", label: "Leaf #10", bbox: { x: 100, y: 310, width: 86, height: 66 } },
  { id: 11, type: "boll", label: "Boll #1", bbox: { x: 350, y: 40, width: 55, height: 55 } },
  { id: 12, type: "boll", label: "Boll #2", bbox: { x: 60, y: 310, width: 50, height: 50 } },
  { id: 13, type: "boll", label: "Boll #3", bbox: { x: 200, y: 170, width: 52, height: 52 } },
  { id: 14, type: "pest", label: "Pest #1", bbox: { x: 310, y: 300, width: 40, height: 35 } },
  { id: 15, type: "pest", label: "Pest #2", bbox: { x: 150, y: 340, width: 38, height: 33 } },
];

export const MOCK_CLASSIFICATIONS = [
  { objectId: 1, type: "leaf", label: "Leaf #1", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.974 },
  { objectId: 2, type: "leaf", label: "Leaf #2", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.962 },
  { objectId: 3, type: "leaf", label: "Leaf #3", boundary_img_url: "", masked_img_url: "", prediction: "Leaf Spot Bacterial Blight", confidence: 0.984 },
  { objectId: 4, type: "leaf", label: "Leaf #4", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.951 },
  { objectId: 5, type: "leaf", label: "Leaf #5", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.943 },
  { objectId: 6, type: "leaf", label: "Leaf #6", boundary_img_url: "", masked_img_url: "", prediction: "Yellowish Leaf", confidence: 0.917 },
  { objectId: 7, type: "leaf", label: "Leaf #7", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.968 },
  { objectId: 8, type: "leaf", label: "Leaf #8", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.955 },
  { objectId: 9, type: "leaf", label: "Leaf #9", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.941 },
  { objectId: 10, type: "leaf", label: "Leaf #10", boundary_img_url: "", masked_img_url: "", prediction: "Fresh Leaf", confidence: 0.939 },
  { objectId: 11, type: "boll", label: "Boll #1", boundary_img_url: "", masked_img_url: "", prediction: "Healthy Boll", confidence: 0.971 },
  { objectId: 12, type: "boll", label: "Boll #2", boundary_img_url: "", masked_img_url: "", prediction: "Healthy Boll", confidence: 0.965 },
  { objectId: 13, type: "boll", label: "Boll #3", boundary_img_url: "", masked_img_url: "", prediction: "Damaged Boll", confidence: 0.889 },
  { objectId: 14, type: "pest", label: "Pest #1", boundary_img_url: "", masked_img_url: "", prediction: "Mealy Bug", confidence: 0.912 },
  { objectId: 15, type: "pest", label: "Pest #2", boundary_img_url: "", masked_img_url: "", prediction: "Red Cotton Bug", confidence: 0.887 },
];

export const MOCK_AGGREGATION = {
  leaves: {
    total: 10,
    healthy: 8,
    diseased: 2,
    diseaseTypes: {
      "Leaf Spot Bacterial Blight": 1,
      "Yellowish Leaf": 1,
    },
  },
  bolls: {
    total: 3,
    healthy: 2,
    damaged: 1,
    rotten: 0,
  },
  pests: {
    total: 2,
    species: {
      "Mealy Bug": 1,
      "Red Cotton Bug": 1,
    },
  },
};

export const PIPELINE_STAGES = [
  { id: "upload", label: "Images Uploaded", icon: "📤", description: "Both images received" },
  { id: "yolo", label: "YOLO Detection", icon: "🎯", description: "Detecting cotton bolls..." },
  { id: "segmentation", label: "Segmentation", icon: "🌿", description: "Segmenting objects..." },
  { id: "cropping", label: "Objects Extracted", icon: "✂️", description: "Cropping detected regions..." },
  { id: "classification", label: "Classification", icon: "🧠", description: "Classifying objects..." },
  { id: "report", label: "Report Generated", icon: "📊", description: "Compiling health report..." },
];
