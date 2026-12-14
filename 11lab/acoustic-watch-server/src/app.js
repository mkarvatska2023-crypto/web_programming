
const express = require("express");

const sensorsRouter = require("./routes/sensors.routes");

const app = express();

// Обробка JSON
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Acoustic Watch API is running"
  });
});

// Підключення маршрутів датчиків
app.use("/api/sensors", sensorsRouter);

// Якщо маршрут не знайдено
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Загальна обробка помилок
app.use((err, req, res, next) => {
  // Помилка неправильного JSON
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON format"
    });
  }

  console.error(err);

  res.status(500).json({
    message: "Internal server error"
  });
});

module.exports = app;
