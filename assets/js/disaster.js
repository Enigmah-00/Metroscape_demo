// ==========================
// Metroscape - Disaster.js
// ==========================
window.Metroscape = window.Metroscape || {};

Metroscape.initDisaster = function () {
  console.log("Initializing Disaster Management Module...");

  // ==========================
  // 1. Leaflet Map Setup
  // ==========================
  const map = L.map("disaster-map").setView([20.5937, 78.9629], 5); // Default: India

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  // Example hazard hotspots
  const hazards = [
    { type: "Earthquake", coords: [28.6139, 77.209], severity: "High" },
    { type: "Flood", coords: [22.5726, 88.3639], severity: "Medium" },
    { type: "Cyclone", coords: [19.076, 72.8777], severity: "High" },
  ];

  hazards.forEach((h) => {
    L.marker(h.coords)
      .addTo(map)
      .bindPopup(`<b>${h.type}</b><br>Severity: ${h.severity}`);
  });

  // ==========================
  // 2. Simulation Form
  // ==========================
  const simForm = document.getElementById("disaster-sim-form");
  const runBtn = document.getElementById("run-disaster-sim");

  runBtn?.addEventListener("click", () => {
    const evacRate = parseInt(document.getElementById("evacuation-rate").value, 10);
    const infraRes = parseInt(document.getElementById("infra-resilience").value, 10);

    runSimulation(evacRate, infraRes);
  });

  // ==========================
  // 3. Simulation Logic
  // ==========================
  function runSimulation(evacRate, infraRes) {
    // Example simple risk model
    let baseRisk = 100;
    let risk = baseRisk - evacRate * 0.5 - infraRes * 0.7;
    if (risk < 0) risk = 0;

    let affectedPop = Math.max(100000 - evacRate * 800 - infraRes * 1000, 0);

    // Update metrics
    document.getElementById("metric-risk").innerText = risk.toFixed(1);
    document.getElementById("metric-pop").innerText = affectedPop.toLocaleString();

    // Update chart
    updateTrendChart(risk);

    // Update recommendations
    updateRecommendations(risk, evacRate, infraRes);
  }

  // ==========================
  // 4. Chart.js Integration
  // ==========================
  let disasterChart;

  function updateTrendChart(newRisk) {
    const ctx = document.getElementById("disaster-trend-chart");
    if (!ctx) return;

    if (disasterChart) {
      disasterChart.data.datasets[0].data.push(newRisk);
      disasterChart.data.labels.push(`Run ${disasterChart.data.labels.length + 1}`);
      disasterChart.update();
    } else {
      disasterChart = new Chart(ctx, {
        type: "line",
        data: {
          labels: ["Run 1"],
          datasets: [
            {
              label: "Risk Index",
              data: [newRisk],
              backgroundColor: "rgba(239,68,68,0.2)",
              borderColor: "#ef4444",
              borderWidth: 2,
              tension: 0.3,
              fill: true,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: "Disaster Risk Trend",
              font: { size: 18, weight: "bold" },
              color: "#ef4444",
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
            },
          },
        },
      });
    }
  }

  // ==========================
  // 5. Recommendations
  // ==========================
  function updateRecommendations(risk, evacRate, infraRes) {
    const recsEl = document.getElementById("disaster-recs");
    if (!recsEl) return;

    let recs = [];

    if (risk > 70) {
      recs.push("⚠️ Urgently improve evacuation drills.");
      recs.push("⚠️ Strengthen critical infrastructure immediately.");
    } else if (risk > 40) {
      recs.push("🔧 Moderate risk — invest in resilient housing.");
      recs.push("🚍 Improve public awareness campaigns.");
    } else {
      recs.push("✅ Low risk — maintain current safety protocols.");
      recs.push("🌱 Expand green buffers to reduce flood damage.");
    }

    if (evacRate < 20) {
      recs.push("🏃 Increase evacuation capacity.");
    }

    if (infraRes < 20) {
      recs.push("🏗️ Upgrade buildings to withstand hazards.");
    }

    recsEl.innerHTML = recs.map((r) => `<li>${r}</li>`).join("");
  }
};
