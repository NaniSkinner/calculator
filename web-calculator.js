const express = require("express");
const path = require("path");
const Calculator = require("./calculator");

const app = express();
const PORT = process.env.PORT || 3000;
const calc = new Calculator();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API Routes
app.post("/api/calculate", (req, res) => {
  try {
    const { expression } = req.body;

    if (!expression) {
      return res.status(400).json({ error: "Expression is required" });
    }

    const result = calc.evaluate(expression);
    res.json({
      expression,
      result,
      success: true,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
      success: false,
    });
  }
});

app.post("/api/basic", (req, res) => {
  try {
    const { operation, a, b } = req.body;

    if (operation === undefined || a === undefined || b === undefined) {
      return res
        .status(400)
        .json({ error: "Operation and numbers are required" });
    }

    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let result;

    switch (operation) {
      case "add":
        result = calc.add(numA, numB);
        break;
      case "subtract":
        result = calc.subtract(numA, numB);
        break;
      case "multiply":
        result = calc.multiply(numA, numB);
        break;
      case "divide":
        result = calc.divide(numA, numB);
        break;
      default:
        return res.status(400).json({ error: "Invalid operation" });
    }

    res.json({
      operation,
      operands: [numA, numB],
      result,
      success: true,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
      success: false,
    });
  }
});

app.get("/api/history", (req, res) => {
  res.json({
    history: calc.getHistory(),
    success: true,
  });
});

app.delete("/api/history", (req, res) => {
  calc.clearHistory();
  res.json({
    message: "History cleared",
    success: true,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌐 Calculator Web App running on http://localhost:${PORT}`);
  console.log("📱 Open your browser to use the web interface");
  console.log("🔗 API endpoints available at /api/*");
});
