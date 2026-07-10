import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

export default function PipelineStage({ stage, status, index, isLast }) {
  const isActive = status === "active";
  const isCompleted = status === "completed";

  return (
    <div className="flex items-start gap-3">
      {/* Connector line + dot */}
      <div className="flex flex-col items-center">
        {/* Dot / Icon */}
        <div
          className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 transition-colors duration-300 ${
            isCompleted
              ? "bg-primary-500 text-white"
              : isActive
              ? "bg-primary-500/20 border-2 border-primary-400 text-primary-300"
              : "bg-slate-700/60 border border-slate-600/40 text-slate-500"
          }`}
        >
          {isCompleted ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Check className="w-3.5 h-3.5" />
            </motion.div>
          ) : isActive ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <span className="text-[10px]">{stage.icon}</span>
          )}
        </div>

        {/* Connector line */}
        {!isLast && (
          <div className="relative w-px h-7 bg-slate-700/40 overflow-hidden">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: isCompleted ? "100%" : 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute top-0 left-0 w-full bg-primary-500"
            />
          </div>
        )}
      </div>

      {/* Label */}
      <div className="pt-0.5 min-w-0">
        <p
          className={`text-sm font-medium truncate transition-colors duration-300 ${
            isCompleted
              ? "text-primary-300"
              : isActive
              ? "text-white"
              : "text-slate-500"
          }`}
        >
          {stage.label}
        </p>
        {isActive && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] text-primary-300/60 mt-0.5"
          >
            {stage.description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
