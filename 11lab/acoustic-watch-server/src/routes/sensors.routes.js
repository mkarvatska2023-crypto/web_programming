
const express = require("express");
const router = express.Router();

const sensors = require("../data/sensors");

let nextId = Math.max(0, ...sensors.map(sensor => sensor.id)) + 1;

// Перевірка ID
function parseId(value) {
  const id = Number(value);

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    String(id) !== value
  ) {
    return null;
  }

  return id;
}

// Перевірка даних датчика
function validSensor(sensor) {
  return (
    sensor &&
    typeof sensor.name === "string" &&
    sensor.name.trim().length > 0 &&
    typeof sensor.district === "string" &&
    sensor.district.trim().length > 0 &&
    typeof sensor.noiseLevel === "number" &&
    Number.isFinite(sensor.noiseLevel) &&
    sensor.noiseLevel >= 0 &&
    sensor.noiseLevel <= 120 &&
    ["active", "inactive"].includes(sensor.status)
  );
}

// GET — отримати всі датчики
router.get("/", (req, res) => {
  res.status(200).json(sensors);
});

// GET — отримати датчик за ID
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "Invalid sensor ID"
    });
  }

  const sensor = sensors.find(item => item.id === id);

  if (!sensor) {
    return res.status(404).json({
      message: "Sensor not found"
    });
  }

  res.status(200).json(sensor);
});

// POST — створити датчик
router.post("/", (req, res) => {
  if (!validSensor(req.body)) {
    return res.status(400).json({
      message: "Invalid sensor data"
    });
  }

  const newSensor = {
    id: nextId++,
    name: req.body.name.trim(),
    district: req.body.district.trim(),
    noiseLevel: req.body.noiseLevel,
    status: req.body.status
  };

  sensors.push(newSensor);

  res.status(201).json(newSensor);
});

// PUT — повністю оновити датчик
router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "Invalid sensor ID"
    });
  }

  const sensor = sensors.find(item => item.id === id);

  if (!sensor) {
    return res.status(404).json({
      message: "Sensor not found"
    });
  }

  if (!validSensor(req.body)) {
    return res.status(400).json({
      message: "Invalid sensor data"
    });
  }

  sensor.name = req.body.name.trim();
  sensor.district = req.body.district.trim();
  sensor.noiseLevel = req.body.noiseLevel;
  sensor.status = req.body.status;

  res.status(200).json(sensor);
});

// DELETE — видалити датчик
router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      message: "Invalid sensor ID"
    });
  }

  const index = sensors.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Sensor not found"
    });
  }

  sensors.splice(index, 1);

  res.status(204).send();
});

module.exports = router;
