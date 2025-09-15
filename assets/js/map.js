// assets/js/map.js

window.Metroscape = window.Metroscape || {};

Metroscape.initMap = function () {
  // --- Base map setup ---
  const map = L.map("main-map").setView([23.8103, 90.4125], 11); // Example: Dhaka
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  // --- Example datasets for overview ---
  const pollutionData = [
    { lat: 23.81, lng: 90.41, aqi: 150 },
    { lat: 23.75, lng: 90.38, aqi: 90 }
  ];

  const disasterData = [
    { lat: 23.85, lng: 90.42, type: "Flood" },
    { lat: 23.78, lng: 90.40, type: "Fire" }
  ];

  const housingData = [
    { lat: 23.79, lng: 90.43, affordability: "Low" },
    { lat: 23.73, lng: 90.37, affordability: "High" }
  ];

  const wasteData = [
    { lat: 23.80, lng: 90.45, volume: "High" },
    { lat: 23.76, lng: 90.39, volume: "Medium" }
  ];

  // --- Pollution markers ---
  const pollutionLayer = L.layerGroup(
    pollutionData.map(p =>
      L.circleMarker([p.lat, p.lng], {
        radius: 8,
        fillColor: p.aqi > 120 ? "#e74c3c" : "#f1c40f",
        color: "#333",
        weight: 1,
        fillOpacity: 0.8
      }).bindPopup(`<b>Pollution</b><br>AQI: ${p.aqi}`)
    )
  );

  // --- Disaster markers ---
  const disasterLayer = L.layerGroup(
    disasterData.map(d =>
      L.marker([d.lat, d.lng]).bindPopup(`<b>Disaster</b><br>Type: ${d.type}`)
    )
  );

  // --- Housing markers ---
  const housingLayer = L.layerGroup(
    housingData.map(h =>
      L.circleMarker([h.lat, h.lng], {
        radius: 8,
        fillColor: h.affordability === "High" ? "#2ecc71" : "#e67e22",
        color: "#333",
        weight: 1,
        fillOpacity: 0.8
      }).bindPopup(
        `<b>Housing</b><br>Affordability: ${h.affordability}`
      )
    )
  );

  // --- Waste markers ---
  const wasteLayer = L.layerGroup(
    wasteData.map(w =>
      L.circleMarker([w.lat, w.lng], {
        radius: 8,
        fillColor: w.volume === "High" ? "#8e44ad" : "#3498db",
        color: "#333",
        weight: 1,
        fillOpacity: 0.8
      }).bindPopup(`<b>Waste</b><br>Volume: ${w.volume}`)
    )
  );

  // --- Add layers to map ---
  pollutionLayer.addTo(map);
  disasterLayer.addTo(map);
  housingLayer.addTo(map);
  wasteLayer.addTo(map);

  // --- Layer control ---
  L.control
    .layers(
      {},
      {
        "Pollution": pollutionLayer,
        "Disaster": disasterLayer,
        "Housing": housingLayer,
        "Waste": wasteLayer
      },
      { collapsed: false }
    )
    .addTo(map);
};
