import { motion } from "framer-motion";
import HealthScoreGauge from "./HealthScoreGauge";
import HealthIndicators from "./HealthIndicators";
import AggregationSummary from "./AggregationSummary";
import YieldEstimation from "./YieldEstimation";
import Recommendations from "./Recommendations";
import HealthPieChart from "../charts/HealthPieChart";
import BollBarChart from "../charts/BollBarChart";
import { calculateOverallHealth } from "../../utils/healthCalculator";

export default function HealthDashboard({ results }) {
  const { aggregation, yolo } = results;
  const overallHealth = calculateOverallHealth(aggregation);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="space-y-4"
    >
      <h2 className="font-heading text-lg text-white">
        Results
      </h2>

      <div className="card p-5">
        <HealthScoreGauge score={overallHealth} />
      </div>

      <div className="card p-5">
        <HealthIndicators
          aggregation={aggregation}
          overallHealth={overallHealth}
        />
      </div>

      <div className="card p-5 space-y-4">
        <HealthPieChart aggregation={aggregation} />
        <div className="section-divider" />
        <BollBarChart aggregation={aggregation} />
      </div>

      <div className="card p-5">
        <AggregationSummary aggregation={aggregation} />
      </div>

      <div className="card p-5">
        <YieldEstimation yoloResults={yolo} />
      </div>

      <div className="card p-5">
        <Recommendations aggregation={aggregation} />
      </div>
    </motion.div>
  );
}
