import React, { useState, useEffect, useRef } from 'react';
import LoopIcon from '@mui/icons-material/Loop';
import ExploreIcon from '@mui/icons-material/Explore';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import './App.css';
import handleConvert from './handleConvert';

function App() {
  const [gmsInput, setGmsInput] = useState('');
  const [utmInput, setUtmInput] = useState('');
  const [latLon, setLatLon] = useState({ lat: '', lon: '' });
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);

  // --- Inicializa mapa ---
  useEffect(() => {
    async function initMap() {
      const position = { lat: -15.775556, lng: -47.797089 };
      const { Map } = await window.google.maps.importLibrary('maps');
      const { AdvancedMarkerElement } = await window.google.maps.importLibrary('marker');

      mapInstance.current = new Map(mapRef.current, {
        zoom: 14,
        center: position,
        mapId: 'DEMO_MAP_ID',
      });

      markerRef.current = new AdvancedMarkerElement({
        map: mapInstance.current,
        position,
        title: 'Default Position',
      });
    }

    if (window.google) initMap();
  }, []);

  // --- Máscara visual GMS (só números permitidos) ---
  const maskGMS = (value) => {
    const cleaned = value.replace(/\D/g, ''); // só números
    const parts = cleaned.match(/^(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})(\d{0,2})?/) || [];
    // lat e lon montados progressivamente
    let formatted = '';
    if (parts[1]) formatted += parts[1].padEnd(2, '_') + '° ';
    if (parts[2]) formatted += parts[2].padEnd(2, '_') + "' ";
    if (parts[3]) formatted += parts[3].padEnd(2, '_') + '" S, ';
    if (parts[4]) formatted += parts[4].padEnd(3, '_') + '° ';
    if (parts[5]) formatted += parts[5].padEnd(2, '_') + "' ";
    if (parts[6]) formatted += parts[6].padEnd(2, '_') + '" W';
    return formatted.trim();
  };

  // --- Máscara visual UTM ---
  const maskUTM = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const parts = cleaned.match(/^(\d{0,2})(\d{0,6})(\d{0,7})/) || [];
    let formatted = '';
    if (parts[1]) formatted += parts[1].padEnd(2, '_') + 'S, ';
    if (parts[2]) formatted += parts[2].padEnd(6, '_') + ', ';
    if (parts[3]) formatted += parts[3].padEnd(7, '_') + ', S';
    return formatted.trim();
  };

  // --- Converte coordenadas ---
  const handleConversion = async (inputValue) => {
    const cleanedInput = inputValue.replace(/_/g, '');
    const result = await handleConvert(cleanedInput);
    if (!result?.lat || !result?.lon) {
      alert('Erro na conversão!');
      return;
    }
    setLatLon({ lat: result.lat, lon: result.lon });
  };

  // --- Atualiza marcador ---
  useEffect(() => {
    if (latLon.lat && latLon.lon && mapInstance.current && markerRef.current) {
      const newPosition = { lat: parseFloat(latLon.lat), lng: parseFloat(latLon.lon) };
      markerRef.current.position = newPosition;
      mapInstance.current.setCenter(newPosition);
    }
  }, [latLon]);

  return (
    <div className="App">
      <div className="header">
        <h1>Coordinates Converter 🧭</h1>
      </div>

      <div className="container">
        <div id="map" className="map" ref={mapRef}></div>

        <div className="inputs glass">
          {/* --- Campo GMS --- */}
          <div className="input-group">
            <p><ExploreIcon /> GMS</p>
            <input
              type="text"
              value={gmsInput}
              onChange={(e) => setGmsInput(maskGMS(e.target.value))}
              placeholder="23° 33' 01&quot; S, 046° 38' 00&quot; W"
              maxLength={25}
            />
            <button onClick={() => handleConversion(gmsInput)}>
              <LoopIcon /> Convert
            </button>
          </div>

          {/* --- Campo UTM --- */}
          <div className="input-group">
            <p><GpsFixedIcon /> UTM</p>
            <input
              type="text"
              value={utmInput}
              onChange={(e) => setUtmInput(maskUTM(e.target.value))}
              placeholder="23S, 332126, 7390662, S"
              maxLength={25}
            />
            <button onClick={() => handleConversion(utmInput)}>
              <LoopIcon /> Convert
            </button>
          </div>

          {/* --- Resultados --- */}
          <p>Latitude (Decimal)</p>
          <input type="text" readOnly value={latLon.lat} />

          <p>Longitude (Decimal)</p>
          <input type="text" readOnly value={latLon.lon} />
        </div>
      </div>
    </div>
  );
}

export default App;
