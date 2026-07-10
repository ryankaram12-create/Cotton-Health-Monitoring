import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function HealthScoreGauge({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  const color =
    score >= 75 ? "#34d399" : score >= 50 ? "#fbbf24" : "#fb7185";

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.floor(score / 40));
    const interval = setInterval(() => {
      current += step;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(interval);
      } else {
        setAnimatedScore(current);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [score]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-3"
    >
      <div className="relative w-32 h-32">
        <svg className="w-full h-full" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="rgba(51,65,85,0.5)"
            strokeWidth="8"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="progress-ring-circle"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-2xl font-semibold"
            style={{ color }}
          >
            {animatedScore}
          </span>
          <span className="text-[10px] text-slate-500">/100</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-heading text-white">Plant Health Score</p>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Based on leaf, boll, and pest analysis
        </p>
      </div>
    </motion.div>
  );
}
