import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { drawMockYoloAnnotations } from "../../utils/canvasAnnotations";
import { getYieldCategory } from "../../utils/healthCalculator";

export default function YoloDetection({ yoloResults, plantImage }) {
  const canvasRef = useRef(null);
  const [animatedCount, setAnimatedCount] = useState(0);

  const { bollCount, confidence } = yoloResults;
  const yield_ = getYieldCategory(bollCount);

  useEffect(() => {
    if (!canvasRef.current || !plantImage) return;

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;

      if (yoloResults.annotatedImage) {
        const annotatedImg = new Image();
        annotatedImg.onload = () => {
          ctx.drawImage(annotatedImg, 0, 0, canvas.width, canvas.height);
        };
        annotatedImg.src = yoloResults.annotatedImage;
      } else {
        drawMockYoloAnnotations(canvas, img, bollCount);
      }
    };
    img.src = plantImage.preview;
  }, [plantImage, bollCount, yoloResults.annotatedImage]);

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.floor(bollCount / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= bollCount) {
        setAnimatedCount(bollCount);
        clearInterval(interval);
      } else {
        setAnimatedCount(current);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [bollCount]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card p-5 space-y-4"
    >
      <h3 className="font-heading text-lg text-white">
        Boll Detection
      </h3>

      <div className="image-container bg-surface-850">
        <canvas
          ref={canvasRef}
          className="w-full rounded-md"
          style={{ maxHeight: "320px", objectFit: "contain" }}
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="card-flat p-3 text-center">
          <p className="text-xs text-slate-500 mb-1">Bolls Found</p>
          <p className="text-xl font-semibold text-primary-300">
            {animatedCount}
          </p>
        </div>
        <div className="card-flat p-3 text-center">
          <p className="text-xs text-slate-500 mb-1">Yield</p>
          <p
            className={`text-lg font-semibold ${
              yield_.color === "green"
                ? "text-primary-400"
                : yield_.color === "yellow"
                ? "text-accent-400"
                : "text-danger-400"
            }`}
          >
            {yield_.category}
          </p>
        </div>
        <div className="card-flat p-3 text-center">
          <p className="text-xs text-slate-500 mb-1">Confidence</p>
          <p className="text-lg font-semibold text-white">
            {Math.round(confidence * 100)}%
          </p>
        </div>
      </div>
    </motion.div>
  );
}
