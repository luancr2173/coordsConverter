import React, { useState } from 'react';
import LoopIcon from '@mui/icons-material/Loop';
import './App.css';
import handleConvert from './handleConvert';

function App() {
  const [input, setInput] = useState('');
  const [latLon, setLatLon] = useState({ lat: '', lon: '' });
  const [place, setPlace] = useState('');

  return (
    <div className="App">
      <div className="header">
        <h1>Coordinates Converter</h1>
      </div>

      <div className="container">
        <div className="image">
          <LoopIcon className="spin" />
        </div>

        <div className="inputs glass">
          <p>Enter coordinates (GMS or UTM)</p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`GMS: 23°33'01"S,46°38'00"W\nUTM: 23S,332126,7390662,S`}
          />
          <button onClick={() => handleConvert(input, setLatLon, setPlace)}>Convert</button>

          <p>Latitude</p>
          <input type="text" readOnly value={latLon.lat} />

          <p>Longitude</p>
          <input type="text" readOnly value={latLon.lon} />

          <p>Place</p>
          <input type="text" readOnly value={place} />
        </div>
      </div>
    </div>
  );
}

export default App;
