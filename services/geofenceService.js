const turf = require("@turf/turf");
const zones = require("../config/zones");
const vehicleState = require("../data/vehicleState");

function detectZone(lat, lng) {
  const point = turf.point([lng, lat]);

  for (const zone of zones) {
    const polygon = turf.polygon([[...zone.polygon]]);
    const inside = turf.booleanPointInPolygon(point, polygon);

    if (inside) return zone;
  }

  return null;
}

function updateVehicleZone(vehicleId, newZone) {
  const currentZone = vehicleState[vehicleId] || null;

  if (!currentZone && newZone) {
    console.log(`ENTER: ${vehicleId} entered ${newZone.name}`);
  } else if (currentZone && !newZone) {
    console.log(`EXIT: ${vehicleId} exited ${currentZone.name}`);
  } else if (currentZone?.id !== newZone?.id) {
    console.log(
      `MOVE: ${vehicleId} moved from ${currentZone?.name} to ${newZone?.name}`
    );
  }

  vehicleState[vehicleId] = newZone;
}

module.exports = {
  detectZone,
  updateVehicleZone
};