const geofence = require("../services/geofenceService");
const vehicleState = require("../data/vehicleState");

exports.processLocationEvent = (req, res) => {
  const { vehicleId, lat, lng } = req.body;

  if (!vehicleId || !lat || !lng) {
    return res.status(400).json({ error: "vehicleId, lat, lng required" });
  }

  const zone = geofence.detectZone(lat, lng);
  geofence.updateVehicleZone(vehicleId, zone);

  res.json({
    status: "processed",
    currentZone: zone ? zone.name : "Outside all zones"
  });
};

exports.getVehicleStatus = (req, res) => {
  const vehicleId = req.params.id;
  const zone = vehicleState[vehicleId];

  res.json({
    vehicleId,
    zone: zone ? zone.name : "Outside all zones"
  });
};