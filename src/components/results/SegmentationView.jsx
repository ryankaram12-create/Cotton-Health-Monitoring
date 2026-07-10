import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { drawMockSegmentation } from "../../utils/canvasAnnotations";

export default function SegmentationView({ segmentationResults, branchImage }) {
  const canvasRef = useRef(null);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    if (!canvasRef.current || !branchImage) return;

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      canvas.width = w;
      canvas.height = h;

      if (showOverlay) {
        drawMockSegmentation(canvas, img, segmentationResults.objects);
      } else {
        ctx.drawImage(img, 0, 0, w, h);
      }
    };
    img.src = branchImage.preview;
  }, [branchImage, segmentationResults, showOverlay]);

  const legend = [
    { label: "Leaf", color: "#22c55e" },
    { label: "Boll", color: "#f5f5f5" },
    { label: "Pest", color: "#ef4444" },
    { label: "Background", color: "#0f172a" },
  ];

  const leaves = segmentationResults.objects.filter((o) => o.type === "leaf").length;
  const bolls = segmentationResults.objects.filter((o) => o.type === "boll").length;
  const pests = segmentationResults.objects.filter((o) => o.type === "pest").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="card p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg text-white">
          Leaf &amp; Boll Map
        </h3>
        <button
          onClick={() => setShowOverlay(!showOverlay)}
          className="p-1.5 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
          title={showOverlay ? "Show original" : "Show segmentation"}
        >
          {showOverlay ? (
            <Eye className="w-4 h-4 text-primary-400" />
          ) : (
            <EyeOff className="w-4 h-4 text-slate-500" />
          )}
        </button>
      </div>

      <div className="image-container bg-surface-850">
        <canvas
          ref={canvasRef}
          className="w-full rounded-md"
          style={{ maxHeight: "320px", objectFit: "contain" }}
        />
      </div>

      <div className="flex items-center justify-center gap-4">
        {legend.map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-sm border border-white/20"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-slate-400">{item.label}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-slate-400">
        <span className="font-medium text-primary-300">{leaves}</span> leaves,{" "}
        <span className="font-medium text-white">{bolls}</span> bolls,{" "}
        <span className="font-medium text-danger-400">{pests}</span> pests detected
      </p>
    </motion.div>
  );
}
