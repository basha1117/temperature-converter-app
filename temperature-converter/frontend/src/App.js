import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [temperature, setTemperature] = useState('');
  const [fromUnit, setFromUnit] = useState('C');
  const [toUnit, setToUnit] = useState('F');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  // This runs when the page loads
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('http://localhost:5000/history');
      setHistory(response.data);
    } catch (error) {
      console.log('Could not get history:', error);
    }
  };

  const handleConvert = async () => {
    if (!temperature) {
      alert('Please type a number first!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/convert', {
        temperature: parseFloat(temperature),
        fromUnit: fromUnit,
        toUnit: toUnit
      });
      setResult(response.data.result);
      fetchHistory(); // Refresh history
    } catch (error) {
      console.log('Conversion failed:', error);
      alert('Something went wrong. Is your server running?');
    }
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <div className="container">
      <h1>Temperature Converter</h1>

      <div className="converter-box">
        <div className="input-group">
          <label>Temperature:</label>
          <input
            type="number"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
            placeholder="Enter temperature"
          />
        </div>

        <div className="units-row">
          <div className="input-group">
            <label>From:</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              <option value="C">Celsius (C)</option>
              <option value="F">Fahrenheit (F)</option>
              <option value="K">Kelvin (K)</option>
            </select>
          </div>

          <button className="swap-btn" onClick={swapUnits}>Swap</button>

          <div className="input-group">
            <label>To:</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              <option value="C">Celsius (C)</option>
              <option value="F">Fahrenheit (F)</option>
              <option value="K">Kelvin (K)</option>
            </select>
          </div>
        </div>

        <button className="convert-btn" onClick={handleConvert}>
          Convert!
        </button>

        {result !== null && (
          <div className="result-box">
            <h2>Result: {result} {toUnit === 'C' ? 'C' : toUnit === 'F' ? 'F' : 'K'}</h2>
          </div>
        )}
      </div>

      <div className="history-box">
        <h3>Recent Conversions</h3>
        {history.length === 0 ? (
          <p>No conversions yet. Try one above!</p>
        ) : (
          <ul>
            {history.map((item, index) => (
              <li key={index}>
                {item.fromTemp} {item.fromUnit} = {item.toTemp} {item.toUnit}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
