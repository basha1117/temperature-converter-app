const express = require('express');
const cors = require('cors');

const app = express();

// These are like rules for your app
app.use(cors());
app.use(express.json());

// This is our "memory box" - it stores history while the server is running
// When you restart the server, this gets empty again!
const history = [];

// This is the math part - converting temperatures!
app.post('/convert', (req, res) => {
  const { temperature, fromUnit, toUnit } = req.body;
  let result;

  // First, convert to Celsius as a "middle step"
  let celsius;
  if (fromUnit === 'C') {
    celsius = temperature;
  } else if (fromUnit === 'F') {
    celsius = (temperature - 32) * 5 / 9;
  } else if (fromUnit === 'K') {
    celsius = temperature - 273.15;
  }

  // Then convert from Celsius to the target unit
  if (toUnit === 'C') {
    result = celsius;
  } else if (toUnit === 'F') {
    result = (celsius * 9 / 5) + 32;
  } else if (toUnit === 'K') {
    result = celsius + 273.15;
  }

  // Round to 2 decimal places so it's pretty
  result = Math.round(result * 100) / 100;

  // Save to our memory box (history array)
  // We add new items to the BEGINNING so newest is first
  history.unshift({
    fromTemp: temperature,
    fromUnit: fromUnit,
    toTemp: result,
    toUnit: toUnit,
    date: new Date().toLocaleString()
  });

  // Keep only the last 10 items so it doesn't get too big
  if (history.length > 10) {
    history.pop(); // remove the oldest one
  }

  res.json({ result: result });
});

// Get all history from our memory box
app.get('/history', (req, res) => {
  res.json(history);
});

// Start the server!
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
