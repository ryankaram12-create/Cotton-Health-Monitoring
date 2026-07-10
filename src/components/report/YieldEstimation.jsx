import { motion } from "framer-motion";
import { getYieldCategory } from "../../utils/healthCalculator";

export default function YieldEstimation({ yoloResults }) {
  const { bollCount, confidence } = yoloResults;
  const yield_ = getYieldCategory(bollCount);

  const color =
    yield_.category === "High"
      ? "text-primary-400"
      : yield_.category === "Medium"
      ? "text-accent-400"
      : "text-danger-400";

  const bgColor =
    yield_.category === "High"
      ? "bg-primary-500/10 border-primary-500/20"
      : yield_.category === "Medium"
      ? "bg-accent-500/10 border-accent-500/20"
      : "bg-danger-500/10 border-danger-500/20";

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-heading text-white">Yield Estimation</h4>

      <div className={`p-4 rounded-lg border ${bgColor}`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-slate-500">Yield Category</span>
          <span className={`text-lg font-semibold ${color}`}>
            {yield_.category}
          </span>
        </div>

        <div className="section-divider" />

        <div className="flex items-center justify-between text-sm">
          <div>
            <span className="text-slate-500">Bolls: </span>
            <span className="font-medium text-white">{bollCount}</span>
          </div>
          <div>
            <span className="text-slate-500">Confidence: </span>
            <span className="font-medium text-white">
              {Math.round(confidence * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
