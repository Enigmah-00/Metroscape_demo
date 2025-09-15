// assets/js/pollution.js

window.Metroscape = window.Metroscape || {};

Metroscape.initPollution = function () {
  console.log("Initializing Pollution Management Module...");

  // ==========================
  // 1. Leaflet Map Setup
  // ==========================
  const map = L.map("pollution-map").setView([23.8103, 90.4125], 11); // Example: Dhaka
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  // Example pollution hotspots
  const pollutionData = [
    { lat: 23.81, lng: 90.41, pm25: 80, aqi: 160 },
    { lat: 23.75, lng: 90.38, pm25: 55, aqi: 120 },
    { lat: 23.77, lng: 90.42, pm25: 40, aqi: 90 }
  ];

  pollutionData.forEach(p => {
    L.circleMarker([p.lat, p.lng], {
      radius: 8,
      fillColor: p.aqi > 150 ? "#e74c3c" : p.aqi > 100 ? "#f1c40f" : "#2ecc71",
      color: "#333",
      weight: 1,
      fillOpacity: 0.8
    })
      .addTo(map)
      .bindPopup(`<b>Pollution</b><br>PM2.5: ${p.pm25}<br>AQI: ${p.aqi}`);
  });

  // ==========================
  // 2. Chart.js: Trend Chart
  // ==========================
  const ctx = document.getElementById("pollution-trend-chart").getContext("2d");
  const pollutionChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "PM2.5",
          data: [80, 75, 70, 60, 55, 50],
          borderColor: "#e74c3c",
          backgroundColor: "rgba(231,76,60,0.2)",
          tension: 0.3,
          fill: true
        },
        {
          label: "AQI",
          data: [160, 150, 140, 120, 110, 100],
          borderColor: "#f1c40f",
          backgroundColor: "rgba(241,196,15,0.2)",
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
        title: {
          display: true,
          text: "Air Pollution Trend",
          font: { size: 18, weight: "bold" },
          color: "#1e3a8a"
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  // ==========================
  // 3. Metrics Update
  // ==========================
  function updateMetrics(pm25, aqi) {
    document.getElementById("metric-pm25").textContent = pm25;
    document.getElementById("metric-aqi").textContent = aqi;
  }

  // Initialize metrics with first data point
  updateMetrics(pollutionData[0].pm25, pollutionData[0].aqi);

  // ==========================
  // 4. Simulation Logic
  // ==========================
  document.getElementById("run-pollution-sim").addEventListener("click", () => {
    const trafficReduction = parseInt(document.getElementById("reduce-traffic").value, 10) || 0;
    const greenIncrease = parseInt(document.getElementById("increase-green").value, 10) || 0;

    // Simple simulated PM2.5 & AQI model
    const newPm25 = Math.max(0, pollutionData[0].pm25 - trafficReduction * 0.4 - greenIncrease * 0.5);
    const newAqi = Math.max(0, pollutionData[0].aqi - trafficReduction * 0.6 - greenIncrease * 0.7);

    updateMetrics(newPm25.toFixed(1), newAqi.toFixed(1));

    // Update chart
    pollutionChart.data.datasets[0].data.push(newPm25);
    pollutionChart.data.datasets[1].data.push(newAqi);
    pollutionChart.data.labels.push(`Sim ${pollutionChart.data.labels.length + 1}`);
    pollutionChart.update();

    // Recommendations
    const recsEl = document.getElementById("pollution-recs");
    recsEl.innerHTML = `
      <li>Increase public transport usage to reduce PM2.5.</li>
      <li>Expand green cover by ${greenIncrease}% for cleaner air.</li>
      <li>Encourage cycling and walking in the city.</li>
    `;
  });
};
