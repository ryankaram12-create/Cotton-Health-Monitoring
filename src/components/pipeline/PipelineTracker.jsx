import { motion } from "framer-motion";
import PipelineStage from "./PipelineStage";

export default function PipelineTracker({ stages, stageStatuses, currentStage }) {
  const allCompleted = Object.values(stageStatuses).every(
    (s) => s === "completed"
  );
  const hasStarted = Object.values(stageStatuses).some(
    (s) => s !== "pending"
  );

  if (!hasStarted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-3"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-heading text-white">
          Processing Steps
        </h3>
        {allCompleted && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="badge badge-green"
          >
            Done
          </motion.span>
        )}
      </div>

      <div className="card-flat p-3">
        <div className="space-y-0">
          {stages.map((stage, index) => (
            <PipelineStage
              key={stage.id}
              stage={stage}
              status={stageStatuses[stage.id]}
              index={index}
              isLast={index === stages.length - 1}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
