// assets/js/waste.js

window.Metroscape = window.Metroscape || {};

Metroscape.initWaste = function () {
  console.log("Initializing Waste Management Module...");

  // ==========================
  // 1. Leaflet Map Setup
  // ==========================
  const map = L.map("waste-map").setView([23.8103, 90.4125], 11); // Example: Dhaka
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  // Example waste hotspots
  const wasteData = [
    { lat: 23.81, lng: 90.41, volume: "High", recycled: 15 },
    { lat: 23.75, lng: 90.38, volume: "Medium", recycled: 40 },
    { lat: 23.77, lng: 90.42, volume: "Low", recycled: 60 }
  ];

  wasteData.forEach(w => {
    const color = w.volume === "High" ? "#e74c3c" : w.volume === "Medium" ? "#f1c40f" : "#2ecc71";
    L.circleMarker([w.lat, w.lng], {
      radius: 8,
      fillColor: color,
      color: "#333",
      weight: 1,
      fillOpacity: 0.8
    }).addTo(map)
      .bindPopup(`<b>Waste Site</b><br>Volume: ${w.volume}<br>Recycled: ${w.recycled}%`);
  });

  // ==========================
  // 2. Chart.js: Waste Distribution
  // ==========================
  const ctx = document.getElementById("waste-chart").getContext("2d");
  const wasteChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Recycled", "Landfill", "Incinerated", "Composted"],
      datasets: [
        {
          label: "Waste Distribution",
          data: [30, 40, 20, 10],
          backgroundColor: ["#22c55e", "#ef4444", "#f97316", "#3b82f6"],
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true, position: "bottom" },
        title: {
          display: true,
          text: "Waste Management Distribution",
          font: { size: 18, weight: "bold" },
          color: "#1e3a8a"
        }
      }
    }
  });

  // ==========================
  // 3. Metrics Update
  // ==========================
  function updateMetrics(totalVolume, recycledPercent) {
    document.getElementById("metric-waste-volume").textContent = totalVolume;
    document.getElementById("metric-recycled").textContent = recycledPercent + "%";
  }

  // Initialize metrics with first data point
  updateMetrics(wasteData[0].volume, wasteData[0].recycled);

  // ==========================
  // 4. Simulation Logic
  // ==========================
  document.getElementById("run-waste-sim").addEventListener("click", () => {
    const recyclingIncrease = parseInt(document.getElementById("increase-recycling").value, 10) || 0;

    // Update simulated data
    const simulated = wasteData.map(site => {
      let newRecycled = Math.min(100, site.recycled + recyclingIncrease);
      return { ...site, recycled: newRecycled };
    });

    // Update metrics for first site
    updateMetrics(simulated[0].volume, simulated[0].recycled);

    // Update chart data
    wasteChart.data.datasets[0].data = [
      simulated[0].recycled,
      100 - simulated[0].recycled - 20, // Example split for landfill/incineration
      20,
      10
    ];
    wasteChart.update();

    // Update recommendations
    const recsEl = document.getElementById("waste-recs");
    recsEl.innerHTML = simulated.map(site => {
      return `<li>${site.volume} site: Increase recycling to ${site.recycled}% for better sustainability.</li>`;
    }).join("");
  });
};
