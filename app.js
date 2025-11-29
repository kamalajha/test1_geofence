const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const locationController = require("./controllers/locationController");

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.post("/location", locationController.processLocationEvent);
app.get("/vehicle/:id/status", locationController.getVehicleStatus);

const PORT = 4000;
app.listen(PORT, () => {
  console.log("Geofence Server running on port", PORT);
});
