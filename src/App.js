import React, { useState, useEffect, useRef } from "react";
import LoopIcon from "@mui/icons-material/Loop";
import PlaceIcon from "@mui/icons-material/Place";
import "./App.css";
import handleConvert from "./handleConvert";

function App() {
  const [tab, setTab] = useState("utm"); // aba ativa
  const [gmsInput, setGmsInput] = useState("");
  const [utm, setUtm] = useState({
    easting: "",
    northing: "",
    zone: "23",
    hemisphere: "S",
  });
  const [latLon, setLatLon] = useState({ lat: "", lon: "" });
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);

  // --- Inicializa o mapa ---
  useEffect(() => {
    async function initMap() {
      const position = { lat: -15.775556, lng: -47.797089 };
      const { Map } = await window.google.maps.importLibrary("maps");
      const { AdvancedMarkerElement } = await window.google.maps.importLibrary(
        "marker"
      );

      mapInstance.current = new Map(mapRef.current, {
        zoom: 14,
        center: position,
        mapId: "DEMO_MAP_ID",
      });

      markerRef.current = new AdvancedMarkerElement({
        map: mapInstance.current,
        position,
        title: "Default Position",
      });
    }

    if (window.google) initMap();
  }, []);

  // --- Máscara visual GMS ---
  const maskGMS = (value) => {
    // Permite apagar: se for vazio, retorna vazio
    if (!value) return "";

    // Remove caracteres inválidos, mas mantém N, S, E, W
    const cleaned = value.replace(/[^0-9NSWE]/gi, "").toUpperCase();

    let formatted = "";

    // Montagem progressiva com checagem de comprimento
    if (cleaned.length > 0) formatted += cleaned.substring(0, 2);
    if (cleaned.length > 2) formatted += "° " + cleaned.substring(2, 4);
    if (cleaned.length > 4) formatted += "' " + cleaned.substring(4, 6);
    if (cleaned.length > 6)
      formatted += '" ' + cleaned.substring(6, 7).replace(/[^NS]/, "");
    if (cleaned.length > 7) formatted += ", " + cleaned.substring(7, 10);
    if (cleaned.length > 10) formatted += "° " + cleaned.substring(10, 12);
    if (cleaned.length > 12) formatted += "' " + cleaned.substring(12, 14);
    if (cleaned.length > 14)
      formatted += '" ' + cleaned.substring(14, 15).replace(/[^EW]/, "");

    return formatted.trim();
  };

  // --- Atualiza marcador ---
  useEffect(() => {
    if (latLon.lat && latLon.lon && mapInstance.current && markerRef.current) {
      const newPosition = {
        lat: parseFloat(latLon.lat),
        lng: parseFloat(latLon.lon),
      };
      markerRef.current.position = newPosition;
      mapInstance.current.setCenter(newPosition);
    }
  }, [latLon]);

  // --- Converte coordenadas ---
  const handleConversion = async (inputValue) => {
    const cleanedInput = inputValue.replace(/_/g, "");
    const result = await handleConvert(cleanedInput);
    if (!result?.lat || !result?.lon) {
      alert("Erro na conversão!");
      return;
    }
    setLatLon({ lat: result.lat, lon: result.lon });
  };

  // --- Layout visual ---
  return (
    <div className="App">
      <h1>Coordinates Converter 🧭</h1>

      <div id="map" className="map" ref={mapRef}></div>

      <div className="converter-box">
        {/* --- Abas --- */}
        <div className="tabs">
          <button
            className={tab === "utm" ? "active" : ""}
            onClick={() => setTab("utm")}
          >
            UTM para Decimal
          </button>
          <button
            className={tab === "gms" ? "active" : ""}
            onClick={() => setTab("gms")}
          >
            GMS para Decimal
          </button>
        </div>

        {/* --- UTM --- */}
        {tab === "utm" && (
          <div className="utm-form">
            <div className="row">
              <div>
                <label>Leste</label>
                <input
                  type="text"
                  value={utm.easting}
                  onChange={(e) => setUtm({ ...utm, easting: e.target.value })}
                />
              </div>
              <div>
                <label>Norte</label>
                <input
                  type="text"
                  value={utm.northing}
                  onChange={(e) => setUtm({ ...utm, northing: e.target.value })}
                />
              </div>
              <div>
                <label>Zona</label>
                <select
                  value={utm.zone}
                  onChange={(e) => setUtm({ ...utm, zone: e.target.value })}
                >
                  {[...Array(60)].map((_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Hemi.</label>
                <select
                  value={utm.hemisphere}
                  onChange={(e) =>
                    setUtm({ ...utm, hemisphere: e.target.value })
                  }
                >
                  <option value="N">N</option>
                  <option value="S">S</option>
                </select>
              </div>

              <button
                className="convert-btn"
                onClick={() =>
                  handleConversion(
                    `${utm.easting},${utm.northing},${utm.zone},${utm.hemisphere}`
                  )
                }
              >
                <LoopIcon />
              </button>

              <div>
                <label>Latitude</label>
                <input type="text" readOnly value={latLon.lat} />
              </div>
              <div>
                <label>Longitude</label>
                <input type="text" readOnly value={latLon.lon} />
              </div>

              <button className="map-btn">
                <PlaceIcon />
              </button>
            </div>
            <p className="ref">WGS84</p>
          </div>
        )}

        {/* --- GMS --- */}
        {tab === "gms" && (
          <div className="gms-form">
            <label>Coordenada GMS</label>
            <input
              type="text"
              value={gmsInput}
              onChange={(e) => setGmsInput(maskGMS(e.target.value))}
              placeholder={`23° 33' 01" S, 046° 38' 00" W`}
            />
            <button
              className="convert-btn"
              onClick={() => handleConversion(gmsInput)}
            >
              <LoopIcon /> Converter
            </button>
            <div>
              <label>Latitude</label>
              <input type="text" readOnly value={latLon.lat} />
            </div>
            <div>
              <label>Longitude</label>
              <input type="text" readOnly value={latLon.lon} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
