"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface SimpleChartProps {
  labels: string[];     // x-axis labels
  data: number[];       // y-axis values
  color?: string;       // line color (Tailwind hex or any CSS color)
}

export function SimpleChart({ labels, data, color = "#3b82f6" }: SimpleChartProps) {
  const chartData = {
    labels,
    datasets: [
      {
        label: "Statistics",
        data,
        borderColor: color,
        backgroundColor: color + "33", // adds 20% opacity
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return <Line data={chartData} options={options} />;
}
