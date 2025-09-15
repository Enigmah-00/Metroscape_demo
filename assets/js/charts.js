// ==========================
// Chart.js Global Settings
// ==========================
Chart.defaults.font.family = "Inter, Arial, sans-serif";
Chart.defaults.font.size = 14;
Chart.defaults.color = "#333";
Chart.defaults.plugins.legend.labels.boxWidth = 15;
Chart.defaults.plugins.legend.labels.boxHeight = 15;

// ==========================
// Create Chart Helper
// ==========================
function createChart(ctxId, type, labels, data, colors, title) {
  const ctx = document.getElementById(ctxId);
  if (!ctx) return; // skip if element not found

  new Chart(ctx, {
    type: type,
    data: {
      labels: labels,
      datasets: [{
        label: title,
        data: data,
        backgroundColor: colors,
        borderColor: "#1e3a8a",
        borderWidth: type === "line" ? 2 : 1,
        fill: type === "line" ? true : false,
        tension: 0.3 // smooth line curves
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: title,
          font: {
            size: 18,
            weight: "bold"
          },
          color: "#1e3a8a"
        },
        tooltip: {
          backgroundColor: "rgba(30,58,138,0.9)",
          titleColor: "#fff",
          bodyColor: "#fff",
          cornerRadius: 6,
          padding: 10
        },
        legend: {
          display: true,
          position: "bottom"
        }
      },
      scales: type !== "pie" && type !== "doughnut" ? {
        x: {
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          grid: { color: "#eee" }
        }
      } : {}
    }
  });
}

// ==========================
// Example Demo Charts
// ==========================

// Bar Chart
createChart(
  "barChart",
  "bar",
  ["Air", "Water", "Noise", "Waste"],
  [70, 55, 40, 85],
  ["#1e3a8a", "#3b82f6", "#60a5fa", "#93c5fd"],
  "Pollution Levels (%)"
);

// Line Chart
createChart(
  "lineChart",
  "line",
  ["2018", "2019", "2020", "2021", "2022"],
  [20, 35, 25, 45, 60],
  ["rgba(30,58,138,0.4)"],
  "Urban Heat Island Index"
);

// Pie Chart
createChart(
  "pieChart",
  "pie",
  ["Recycled", "Landfill", "Incinerated", "Composted"],
  [40, 30, 20, 10],
  ["#22c55e", "#ef4444", "#f97316", "#3b82f6"],
  "Waste Management Distribution"
);
