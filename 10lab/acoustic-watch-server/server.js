const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const sensors = [
  {
    id: 1,
    location: "Аудиторія 101",
    noiseLevel: 58,
    status: "Норма"
  },
  {
    id: 2,
    location: "Бібліотека",
    noiseLevel: 72,
    status: "Підвищений шум"
  },
  {
    id: 3,
    location: "Хол",
    noiseLevel: 85,
    status: "Критичний рівень"
  }
];

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Acoustic Watch API працює"
  });
});

app.get("/api/sensors", (req, res) => {
  res.status(200).json(sensors);
});

app.get("/api/sensors/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const sensor = sensors.find(s => s.id === id);

  if (!sensor) {
    return res.status(404).json({
      error: "Сенсор не знайдено"
    });
  }

  res.status(200).json(sensor);
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});