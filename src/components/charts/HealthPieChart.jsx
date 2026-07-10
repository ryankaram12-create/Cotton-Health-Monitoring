import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function HealthPieChart({ aggregation }) {
  const { leaves, bolls } = aggregation;

  const data = {
    labels: [
      "Healthy Leaves",
      "Diseased Leaves",
      "Healthy Bolls",
      "Damaged Bolls",
      "Rotten Bolls",
    ],
    datasets: [
      {
        data: [
          leaves.healthy,
          leaves.diseased,
          bolls.healthy,
          bolls.damaged,
          bolls.rotten,
        ],
        backgroundColor: [
          "rgba(34, 197, 94, 0.7)",
          "rgba(250, 204, 21, 0.7)",
          "rgba(167, 243, 208, 0.7)",
          "rgba(251, 146, 60, 0.7)",
          "rgba(239, 68, 68, 0.7)",
        ],
        borderColor: [
          "rgba(34, 197, 94, 1)",
          "rgba(250, 204, 21, 1)",
          "rgba(167, 243, 208, 1)",
          "rgba(251, 146, 60, 1)",
          "rgba(239, 68, 68, 1)",
        ],
        borderWidth: 1,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: "60%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "rgba(148, 163, 184, 0.8)",
          font: { size: 10, family: "Inter" },
          padding: 8,
          boxWidth: 10,
          boxHeight: 10,
          borderRadius: 2,
          useBorderRadius: true,
        },
      },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.95)",
        titleColor: "#ffffff",
        bodyColor: "rgba(148, 163, 184, 0.9)",
        titleFont: { family: "Inter", size: 12 },
        bodyFont: { family: "Inter", size: 11 },
        borderColor: "rgba(148, 163, 184, 0.1)",
        borderWidth: 1,
        cornerRadius: 6,
        padding: 10,
      },
    },
  };

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-heading text-white">Health Breakdown</h4>
      <div className="card-flat p-4">
        <div className="max-w-[200px] mx-auto">
          <Doughnut data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
