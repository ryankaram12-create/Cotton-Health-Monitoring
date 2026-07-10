import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function BollBarChart({ aggregation }) {
  const { bolls } = aggregation;

  const data = {
    labels: ["Healthy", "Damaged", "Rotten"],
    datasets: [
      {
        label: "Bolls",
        data: [bolls.healthy, bolls.damaged, bolls.rotten],
        backgroundColor: [
          "rgba(34, 197, 94, 0.6)",
          "rgba(251, 146, 60, 0.6)",
          "rgba(239, 68, 68, 0.6)",
        ],
        borderColor: [
          "rgba(34, 197, 94, 1)",
          "rgba(251, 146, 60, 1)",
          "rgba(239, 68, 68, 1)",
        ],
        borderWidth: 1,
        borderRadius: 4,
        barThickness: 28,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: "x",
    scales: {
      x: {
        ticks: {
          color: "rgba(148, 163, 184, 0.7)",
          font: { size: 11, family: "Inter" },
        },
        grid: { display: false },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: "rgba(148, 163, 184, 0.5)",
          font: { size: 10, family: "Inter" },
          stepSize: 1,
        },
        grid: {
          color: "rgba(255, 255, 255, 0.05)",
        },
        border: { display: false },
      },
    },
    plugins: {
      legend: { display: false },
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
      <h4 className="text-sm font-heading text-white">Boll Status</h4>
      <div className="card-flat p-4">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
