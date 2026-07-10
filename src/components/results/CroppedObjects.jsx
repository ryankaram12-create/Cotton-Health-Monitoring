import { motion } from "framer-motion";
import ClassificationCard from "./ClassificationCard";

export default function CroppedObjects({ classifications, segmentationObjects }) {
  const leaves = classifications.filter((c) => c.type === "leaf");
  const bolls = classifications.filter((c) => c.type === "boll");
  const pests = classifications.filter((c) => c.type === "pest");

  const sections = [
    { label: "Leaves", items: leaves },
    { label: "Bolls", items: bolls },
    { label: "Pests", items: pests },
  ].filter((s) => s.items.length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="card p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg text-white">
          Identified Objects
        </h3>
        <span className="text-xs text-slate-500">
          {classifications.length} total
        </span>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap gap-2">
        <div className="px-2.5 py-1 bg-green-500/10 text-green-400 rounded-md border border-green-500/15 text-xs">
          <span className="font-medium">Leaves: {leaves.length}</span>
          <span className="opacity-70 ml-1">({leaves.filter(l => l.prediction === 'Fresh Leaf').length} healthy, {leaves.filter(l => l.prediction !== 'Fresh Leaf').length} diseased)</span>
        </div>
        <div className="px-2.5 py-1 bg-slate-500/10 text-slate-300 rounded-md border border-slate-500/15 text-xs">
          <span className="font-medium">Bolls: {bolls.length}</span>
          <span className="opacity-70 ml-1">({bolls.filter(b => b.prediction === 'Healthy Boll').length} healthy, {bolls.filter(b => b.prediction !== 'Healthy Boll').length} damaged)</span>
        </div>
        {pests.length > 0 && (
          <div className="px-2.5 py-1 bg-danger-500/10 text-danger-400 rounded-md border border-danger-500/15 text-xs">
            <span className="font-medium">Pests: {pests.length}</span>
          </div>
        )}
      </div>

      {sections.map((section) => (
        <div key={section.label} className="space-y-2">
          <h4 className="text-sm font-medium text-slate-300">
            {section.label}
            <span className="text-xs font-normal text-slate-500 ml-1">
              ({section.items.length})
            </span>
          </h4>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
            {section.items.map((item, idx) => (
              <ClassificationCard
                key={item.objectId}
                classification={item}
                index={idx}
              />
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
