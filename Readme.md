This service simulates a backend geofence processing engine for a taxi company. Vehicles send location updates using REST API the system then:
1. Accepts GPS location events
2. Detects when a vehicle enters or exits a zone
3. Stores the latest zone status for every vehicle
4. Provides an API to query zone status

# Features:
POST/location: Recieves real time GPS coordination updates
GET/vehicle/:id/status: Return current zone of a vehicle
Detects: enter,exit,move-within, outside Zone
Supports polygon-based zones

# Tech Stack:
Node.js
Express.js
Morgan(logging)
CORS

# starting Script:
nodemon app.js

# API Testing(via POSTMAN):
POST/location: posted dummy vehicle info
GET/vehicle/:id/status: Returns the latest zone of the vehicle

# Zones:
Defined in "data/zones.js" as polygon coordinates

# Notes:
"Real-Time GPS" is simulated by vehicles repeatedly sending POST requests
In-memory state can be replaced with redis for prodution
