import { motion } from "framer-motion";
import {
  getDiseaseSeverity,
  getPestSeverity,
  getBollHealthIndex,
  getLeafHealthIndex,
  getPestDensity,
} from "../../utils/healthCalculator";

function IndicatorRow({ label, value, dotColor, index }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="flex items-center justify-between py-2 border-b border-white/5 last:border-b-0"
    >
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: dotColor }}
        />
        <span className="text-sm text-slate-300">{label}</span>
      </div>
      <span className="text-sm font-medium text-white">{value}</span>
    </motion.div>
  );
}

export default function HealthIndicators({ aggregation, overallHealth }) {
  const disease = getDiseaseSeverity(aggregation);
  const pest = getPestSeverity(aggregation);
  const bollHealth = getBollHealthIndex(aggregation);
  const leafHealth = getLeafHealthIndex(aggregation);
  const pestDensity = getPestDensity(aggregation);

  const colorForSev = (sev) => {
    const map = { green: "#34d399", yellow: "#fbbf24", red: "#fb7185" };
    return map[sev.color] || map.green;
  };

  const colorForPct = (val, goodThresh, warnThresh) =>
    val >= goodThresh ? "#34d399" : val >= warnThresh ? "#fbbf24" : "#fb7185";

  const colorForDensity = (val) =>
    val <= 10 ? "#34d399" : val <= 25 ? "#fbbf24" : "#fb7185";

  const indicators = [
    { label: "Overall Health", value: `${overallHealth}%`, dotColor: colorForPct(overallHealth, 75, 50) },
    { label: "Disease Severity", value: disease.level, dotColor: colorForSev(disease) },
    { label: "Pest Severity", value: pest.level, dotColor: colorForSev(pest) },
    { label: "Boll Health", value: `${bollHealth}%`, dotColor: colorForPct(bollHealth, 80, 60) },
    { label: "Leaf Health", value: `${leafHealth}%`, dotColor: colorForPct(leafHealth, 80, 60) },
    { label: "Pest Density", value: `${pestDensity}%`, dotColor: colorForDensity(pestDensity) },
  ];

  return (
    <div className="space-y-1">
      <h4 className="text-sm font-heading text-white mb-2">Health Indicators</h4>
      <div>
        {indicators.map((ind, i) => (
          <IndicatorRow key={ind.label} {...ind} index={i} />
        ))}
      </div>
    </div>
  );
}
