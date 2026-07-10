import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, CircleDot, Bug, AlertTriangle, CheckCircle2, Eye } from "lucide-react";

const TYPE_CONFIG = {
  leaf: {
    icon: Leaf,
    border: "border-green-500/20",
    text: "text-green-400",
    bg: "bg-green-500/10",
  },
  boll: {
    icon: CircleDot,
    border: "border-slate-400/20",
    text: "text-slate-300",
    bg: "bg-slate-400/10",
  },
  pest: {
    icon: Bug,
    border: "border-danger-400/20",
    text: "text-danger-400",
    bg: "bg-danger-400/10",
  },
};

const PREDICTION_COLORS = {
  "Fresh Leaf": "text-green-400",
  "Leaf Spot Bacterial Blight": "text-yellow-400",
  "Leaf Reddening": "text-danger-400",
  "Yellowish Leaf": "text-yellow-300",
  "Healthy Boll": "text-green-400",
  "Damaged Boll": "text-orange-400",
  "Boll Rot": "text-danger-400",
  "Mealy Bug": "text-danger-400",
  "Red Cotton Bug": "text-danger-500",
};

export default function ClassificationCard({ classification, index }) {
  const [showMask, setShowMask] = useState(false);
  const config = TYPE_CONFIG[classification.type] || TYPE_CONFIG.leaf;
  const Icon = config.icon;
  
  // Use simple prediction and confidence from updated API
  const prediction = classification.prediction || classification.boundary_class;
  const confidence = classification.confidence || classification.boundary_conf;

  const predictionColor = PREDICTION_COLORS[prediction] || "text-white";
  
  const imgUrl = showMask ? classification.masked_img_url : classification.boundary_img_url;

  const formatConfidence = (conf) => {
    // Add EPSILON to prevent floating-point truncation issues
    return (Math.round((conf + Number.EPSILON) * 1000) / 10).toFixed(1);
  };

  const getGradient = (conf, pred) => {
    const isHealthy = pred === "Fresh Leaf" || pred === "Healthy Boll";
    
    // If Healthy: green progress bars for high confidence
    if (isHealthy) {
      if (conf > 0.9) return "linear-gradient(90deg, #059669, #34d399)";
      if (conf > 0.7) return "linear-gradient(90deg, #d97706, #fbbf24)";
      return "linear-gradient(90deg, #e11d48, #fb7185)";
    } 
    
    // If Boll Rot, Damaged, or other diseases: red/orange progress bars to indicate disease
    if (conf > 0.8) return "linear-gradient(90deg, #e11d48, #fb7185)"; // Red for high confidence disease
    if (conf > 0.5) return "linear-gradient(90deg, #d97706, #fbbf24)"; // Orange/yellow for lower confidence disease
    return "linear-gradient(90deg, #334155, #475569)"; // Gray
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className={`card-flat p-4 border ${config.border} flex flex-col gap-3.5`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-md ${config.bg}`}>
             <Icon className={`w-4 h-4 ${config.text}`} />
          </div>
          <span className="text-sm font-semibold text-white">{classification.label}</span>
        </div>
      </div>

      {/* Main Prediction & Image Section */}
      <div className="flex-1 min-w-0 bg-slate-800/30 rounded-md p-3 border border-slate-700/50 flex flex-col gap-3">
        <div className="relative w-full h-32 rounded-md overflow-hidden bg-black flex items-center justify-center border border-white/5 group">
          {imgUrl ? (
            <img src={imgUrl} alt={classification.label} className="w-full h-full object-contain" />
          ) : (
            <div className="text-slate-600 text-xs">No Img</div>
          )}
          
          <button
            onClick={() => setShowMask(!showMask)}
            className="absolute bottom-2 right-2 bg-slate-900/80 hover:bg-slate-700 text-slate-300 text-[10px] px-2.5 py-1.5 flex items-center gap-1.5 rounded-md border border-slate-600 backdrop-blur transition-colors opacity-0 group-hover:opacity-100 sm:opacity-100"
          >
            <Eye className="w-3 h-3" />
            {showMask ? "Show Original" : "Show Mask"}
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Confidence</p>
            <p className="text-[10px] font-medium text-slate-300">{formatConfidence(confidence)}%</p>
          </div>
          <div className="confidence-bar !h-1.5 !rounded-full overflow-hidden bg-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confidence * 100}%` }}
              transition={{ duration: 0.8, delay: index * 0.04 + 0.2 }}
              className="h-full rounded-full"
              style={{ background: getGradient(confidence, prediction) }}
            />
          </div>
        </div>
      </div>

      {/* Final Assessment */}
      <div className={`mt-0.5 rounded-md p-3 border ${config.border} bg-slate-800/80 flex items-center justify-between shadow-inner`}>
        <div>
          <p className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">Final Assessment</p>
          <p className={`text-[15px] font-bold ${predictionColor} flex items-center gap-1.5`}>
            {(prediction === "Fresh Leaf" || prediction === "Healthy Boll") ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            {prediction}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
