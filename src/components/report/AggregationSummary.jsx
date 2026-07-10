import { motion } from "framer-motion";

function SummarySection({ title, color, rows }) {
  return (
    <div className="space-y-1">
      <h5 className="text-sm font-medium" style={{ color }}>
        {title}
      </h5>
      <div>
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-b-0"
          >
            <span className="text-xs text-slate-400">{row.label}</span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-sm font-medium ${row.color || "text-white"}`}
            >
              {row.value}
            </motion.span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AggregationSummary({ aggregation }) {
  const { leaves, bolls, pests } = aggregation;

  const leafRows = [
    { label: "Healthy", value: leaves.healthy, color: "text-primary-400" },
    { label: "Diseased", value: leaves.diseased, color: leaves.diseased > 0 ? "text-accent-400" : "text-primary-400" },
    ...Object.entries(leaves.diseaseTypes || {}).map(([name, count]) => ({
      label: `  └ ${name}`,
      value: count,
      color: "text-accent-400",
    })),
  ];

  const bollRows = [
    { label: "Healthy", value: bolls.healthy, color: "text-primary-400" },
    { label: "Damaged", value: bolls.damaged, color: bolls.damaged > 0 ? "text-accent-400" : "text-primary-400" },
    { label: "Rotten", value: bolls.rotten, color: bolls.rotten > 0 ? "text-danger-400" : "text-primary-400" },
  ];

  const pestRows = Object.entries(pests.species || {}).map(([name, count]) => ({
    label: name,
    value: count,
    color: "text-danger-400",
  }));

  if (pestRows.length === 0) {
    pestRows.push({ label: "No pests detected", value: "✓", color: "text-primary-400" });
  }

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-heading text-white">Summary</h4>
      <div className="space-y-4">
        <SummarySection
          title={`Leaves (${leaves.total})`}
          color="#34d399"
          rows={leafRows}
        />
        <SummarySection
          title={`Bolls (${bolls.total})`}
          color="#cbd5e1"
          rows={bollRows}
        />
        <SummarySection
          title={`Pests (${pests.total})`}
          color="#fb7185"
          rows={pestRows}
        />
      </div>
    </div>
  );
}
