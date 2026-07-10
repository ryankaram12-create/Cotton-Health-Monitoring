import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { generateRecommendations } from "../../utils/healthCalculator";

const SEVERITY_DOT = {
  good: "#10b981",
  info: "#3b82f6",
  warning: "#f59e0b",
  critical: "#f43f5e",
};

function RecommendationCard({ rec, index }) {
  const [isExpanded, setIsExpanded] = useState(index === 0);
  const dotColor = SEVERITY_DOT[rec.severity] || SEVERITY_DOT.info;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      className="border border-white/5 rounded-lg overflow-hidden bg-white/3"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 text-left cursor-pointer hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: dotColor }}
          />
          <span className="text-sm font-medium text-white truncate">
            {rec.title}
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-white/2"
          >
            <div className="px-3 pb-3 space-y-1.5 pt-1">
              {rec.actions.map((action, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-slate-500 text-xs mt-0.5 shrink-0">–</span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {action}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Recommendations({ aggregation }) {
  const recommendations = generateRecommendations(aggregation);

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-heading text-white">
        Recommendations
      </h4>
      <div className="space-y-2">
        {recommendations.map((rec, i) => (
          <RecommendationCard key={i} rec={rec} index={i} />
        ))}
      </div>
      <p className="text-[10px] text-slate-600 text-center italic">
        General recommendations for demonstration. Consult an agronomist for specific advice.
      </p>
    </div>
  );
}
