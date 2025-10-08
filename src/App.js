import React, { useState, useEffect, useRef } from 'react';
import LoopIcon from '@mui/icons-material/Loop';
import './App.css';
import handleConvert from './handleConvert';

function App() {
  const [input, setInput] = useState('');
  const [latLon, setLatLon] = useState({ lat: '', lon: '' });
  const [place, setPlace] = useState('');
  const mapRef = useRef(null);

  useEffect(() => {
    let map;

    async function initMap() {
      const position = { lat: -15.775556, lng: -47.797089 };
      // Importa dinamicamente as libs do Google Maps
      const { Map } = await window.google.maps.importLibrary('maps');
      const { AdvancedMarkerElement } = await window.google.maps.importLibrary('marker');
      

      map = new Map(mapRef.current, {
        zoom: 14,
        center: position,
        mapId: 'DEMO_MAP_ID',
      });

      new AdvancedMarkerElement({
        map,
        position,
        title: 'Uluru',
      });
    }

    if (window.google) {
      initMap();
    } else {
      console.error('Google Maps não carregado. Verifique se o script está no index.html.');
    }
  }, []);

  return (
    <div className="App">
      <div className="header">
        <h1>Coordinates Converter</h1>
      </div>

      <div className="container">
        <div id="map" className="map" ref={mapRef}></div>

        <div className="inputs glass">
          <p>Enter coordinates (GMS or UTM)</p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`GMS: 23°33'01"S,46°38'00"W\nUTM: 23S,332126,7390662,S`}
          />
          <button onClick={() => handleConvert(input, setLatLon, setPlace)}>
            <LoopIcon /> Convert
          </button>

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
