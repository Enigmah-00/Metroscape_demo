// assets/js/housing.js

window.Metroscape = window.Metroscape || {};

Metroscape.initHousing = function () {
  // --- Map setup ---
  const map = L.map("housing-map").setView([23.8103, 90.4125], 11); // Example: Dhaka
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  // --- Example housing affordability dataset ---
  const housingData = [
    { name: "Central City", lat: 23.8103, lng: 90.4125, rentIndex: 85, affordability: "Low" },
    { name: "Suburb A", lat: 23.7503, lng: 90.3725, rentIndex: 50, affordability: "Medium" },
    { name: "Suburb B", lat: 23.7703, lng: 90.4525, rentIndex: 35, affordability: "High" }
  ];

  // --- Add markers for neighborhoods ---
  housingData.forEach(area => {
    L.circleMarker([area.lat, area.lng], {
      radius: 8,
      fillColor: area.affordability === "High" ? "#2ecc71" : area.affordability === "Medium" ? "#f1c40f" : "#e74c3c",
      color: "#333",
      weight: 1,
      fillOpacity: 0.8
    })
      .addTo(map)
      .bindPopup(`<b>${area.name}</b><br>Rent Index: ${area.rentIndex}<br>Affordability: ${area.affordability}`);
  });

  // --- Chart.js: Housing affordability trend ---
  const ctx = document.getElementById("housing-trend-chart").getContext("2d");
  const housingTrendChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["2015", "2017", "2019", "2021", "2023"],
      datasets: [
        {
          label: "Rent Index",
          data: [40, 55, 65, 78, 85],
          borderColor: "#3498db",
          backgroundColor: "rgba(52,152,219,0.3)",
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      }
    }
  });

  // --- Metrics display ---
  function updateMetrics(area) {
    document.getElementById("metric-rent-index").textContent = area.rentIndex;
    document.getElementById("metric-affordability").textContent = area.affordability;
  }

  // Initialize with first dataset entry
  updateMetrics(housingData[0]);

  // --- Simulation: Adjust rent by % ---
  document.getElementById("run-housing-sim").addEventListener("click", () => {
    const rentChange = parseInt(document.getElementById("adjust-rent").value, 10) || 0;

    const simulated = housingData.map(area => {
      const newRent = Math.max(0, Math.round(area.rentIndex * (1 + rentChange / 100)));
      let affordability;
      if (newRent < 40) affordability = "High";
      else if (newRent < 70) affordability = "Medium";
      else affordability = "Low";
      return { ...area, rentIndex: newRent, affordability };
    });

    // Update metrics with city center as default
    updateMetrics(simulated[0]);

    // Update recommendations
    const recsList = document.getElementById("housing-recs");
    recsList.innerHTML = "";
    simulated.forEach(area => {
      const li = document.createElement("li");
      if (area.affordability === "High") {
        li.textContent = `${area.name}: Affordable. Encourage sustainable growth here.`;
      } else if (area.affordability === "Medium") {
        li.textContent = `${area.name}: Moderate affordability. Monitor rent control policies.`;
      } else {
        li.textContent = `${area.name}: Low affordability. Prioritize affordable housing projects.`;
      }
      recsList.appendChild(li);
    });

    // Update chart with new simulated rent values
    housingTrendChart.data.datasets[0].data = simulated.map(a => a.rentIndex);
    housingTrendChart.update();
  });
};
