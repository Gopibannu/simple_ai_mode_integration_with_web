import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({ sqft: '', bedrooms: '' });
  const [prediction, setPrediction] = useState(null);

  const handlePredict = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const result = await response.json();
    setPrediction(parseFloat(result.predicted_price));
  };

  return (
  <div className="hero-section">
    <div className="header-text">
      <h1>Find the Value of Your Dream Home</h1>
      <p>Enter a few details and our ML model will predict the price.</p>
    </div>

    <div className="input-card">
      <form onSubmit={handlePredict}>
        <div className="input-grid">
          <div className="input-group">
            <label>Square Feet (sq ft)</label>
            <input 
              type="number" 
              placeholder="Enter total square feet" 
              onChange={(e) => setFormData({...formData, sqft: e.target.value})} 
            />
          </div>
          <div className="input-group">
            <label>Bedrooms</label>
            <input 
              type="number" 
              placeholder="Enter number of bedrooms" 
              onChange={(e) => setFormData({...formData, bedrooms: e.target.value})} 
            />
          </div>
        </div>
        <button type="submit" className="predict-btn">Predict Price</button>
      </form>
    </div>
    
   

      {prediction && (
        <div className="result-section">
          <p className="result-label">ESTIMATED PRICE</p>
          <h2 className="result-price">${prediction.toLocaleString()}</h2>
          <p style={{color: '#ffffff'}}>Based on your current ML model analysis.</p>
        </div>
      )}
  </div>
);
}

export default App;