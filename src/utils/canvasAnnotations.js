/**
 * Canvas Annotation Utilities
 * Drawing bounding boxes, segmentation overlays, and crop extraction.
 */

const COLORS = {
  leaf: { fill: "rgba(34, 197, 94, 0.25)", stroke: "#22c55e", label: "Leaf" },
  boll: { fill: "rgba(255, 255, 255, 0.2)", stroke: "#f5f5f5", label: "Boll" },
  pest: { fill: "rgba(239, 68, 68, 0.25)", stroke: "#ef4444", label: "Pest" },
};

const SEGMENTATION_COLORS = {
  background: "rgba(15, 23, 42, 0.8)",
  leaf: "rgba(34, 197, 94, 0.6)",
  boll: "rgba(250, 250, 250, 0.7)",
  pest: "rgba(239, 68, 68, 0.6)",
};

/**
 * Draw YOLO-style bounding boxes on a canvas.
 */
export function drawBoundingBoxes(canvas, detections, sourceImage) {
  const ctx = canvas.getContext("2d");

  if (sourceImage) {
    canvas.width = sourceImage.naturalWidth || sourceImage.width;
    canvas.height = sourceImage.naturalHeight || sourceImage.height;
    ctx.drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
  }

  detections.forEach((det) => {
    const { x, y, width, height, label, confidence, type } = det;
    const color = COLORS[type] || COLORS.boll;

    // Draw filled rectangle
    ctx.fillStyle = color.fill;
    ctx.fillRect(x, y, width, height);

    // Draw border
    ctx.strokeStyle = color.stroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, width, height);

    // Draw label background
    const text = `${label || color.label} ${Math.round(confidence * 100)}%`;
    ctx.font = "bold 12px Inter, sans-serif";
    const textWidth = ctx.measureText(text).width;
    ctx.fillStyle = color.stroke;
    ctx.fillRect(x, y - 20, textWidth + 10, 20);

    // Draw label text
    ctx.fillStyle = "#000";
    ctx.fillText(text, x + 5, y - 6);
  });
}

/**
 * Draw a colored segmentation mask overlay on a canvas.
 */
export function drawSegmentationMask(canvas, regions, sourceImage) {
  const ctx = canvas.getContext("2d");

  if (sourceImage) {
    canvas.width = sourceImage.naturalWidth || sourceImage.width;
    canvas.height = sourceImage.naturalHeight || sourceImage.height;
    ctx.drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
  }

  // Draw semi-transparent overlay
  ctx.globalAlpha = 0.5;
  regions.forEach((region) => {
    const color = SEGMENTATION_COLORS[region.type] || SEGMENTATION_COLORS.background;
    ctx.fillStyle = color;

    if (region.path) {
      const path = new Path2D();
      region.path.forEach((point, i) => {
        if (i === 0) path.moveTo(point.x, point.y);
        else path.lineTo(point.x, point.y);
      });
      path.closePath();
      ctx.fill(path);
    } else if (region.bbox) {
      const { x, y, width, height } = region.bbox;
      ctx.fillRect(x, y, width, height);
    }
  });
  ctx.globalAlpha = 1.0;
}

/**
 * Generate mock YOLO annotations on a canvas for demo purposes.
 * Draws simulated bounding boxes on the uploaded image.
 */
export function drawMockYoloAnnotations(canvas, image, bollCount) {
  const ctx = canvas.getContext("2d");
  const w = image.naturalWidth || image.width;
  const h = image.naturalHeight || image.height;
  canvas.width = w;
  canvas.height = h;
  ctx.drawImage(image, 0, 0, w, h);

  const detections = [];
  for (let i = 0; i < bollCount; i++) {
    const bw = 30 + Math.random() * 40;
    const bh = 30 + Math.random() * 40;
    const bx = Math.random() * (w - bw - 10) + 5;
    const by = Math.random() * (h - bh - 25) + 22;
    const conf = 0.85 + Math.random() * 0.14;
    detections.push({ x: bx, y: by, width: bw, height: bh, label: "Boll", confidence: conf, type: "boll" });
  }

  drawBoundingBoxes(canvas, detections);
  return detections;
}

/**
 * Generate mock segmentation mask overlay for demo purposes.
 */
export function drawMockSegmentation(canvas, image, objects) {
  const ctx = canvas.getContext("2d");
  const w = image.naturalWidth || image.width;
  const h = image.naturalHeight || image.height;
  canvas.width = w;
  canvas.height = h;
  ctx.drawImage(image, 0, 0, w, h);

  // Draw colored regions
  objects.forEach((obj) => {
    const color = SEGMENTATION_COLORS[obj.type] || SEGMENTATION_COLORS.background;
    ctx.fillStyle = color;
    ctx.fillRect(obj.bbox.x, obj.bbox.y, obj.bbox.width, obj.bbox.height);

    // Draw bounding box
    const boxColor = COLORS[obj.type] || COLORS.boll;
    ctx.strokeStyle = boxColor.stroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(obj.bbox.x, obj.bbox.y, obj.bbox.width, obj.bbox.height);

    // Label
    const text = `${obj.label}`;
    ctx.font = "bold 11px Inter, sans-serif";
    const tw = ctx.measureText(text).width;
    ctx.fillStyle = boxColor.stroke;
    ctx.fillRect(obj.bbox.x, obj.bbox.y - 18, tw + 8, 18);
    ctx.fillStyle = "#000";
    ctx.fillText(text, obj.bbox.x + 4, obj.bbox.y - 5);
  });
}

/**
 * Crop a region from an image using a canvas.
 * Returns a data URL of the cropped region.
 */
export function cropRegion(sourceImage, bbox) {
  const tempCanvas = document.createElement("canvas");
  const ctx = tempCanvas.getContext("2d");
  tempCanvas.width = bbox.width;
  tempCanvas.height = bbox.height;
  ctx.drawImage(
    sourceImage,
    bbox.x, bbox.y, bbox.width, bbox.height,
    0, 0, bbox.width, bbox.height
  );
  return tempCanvas.toDataURL("image/png");
}

export { COLORS, SEGMENTATION_COLORS };
