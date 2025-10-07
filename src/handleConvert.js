import * as utm from 'utm';
import { sexagesimalToDecimal } from 'geolib';

const handleConvert = async (input, setLatLon, setPlace) => {
    try {
        let lat, lon;

        if (input.includes('°')) {
            // Detecta GMS
            const [latStr, lonStr] = input.split(',');
            lat = sexagesimalToDecimal(latStr.trim());
            lon = sexagesimalToDecimal(lonStr.trim());
        } else {
            // Detecta UTM: "23S,332126,7390662,S"
            const [zoneLetter, eastingStr, northingStr, hemi] = input.split(',');
            const easting = parseFloat(eastingStr);
            const northing = parseFloat(northingStr);
            const { latitude, longitude } = utm.toLatLon(easting, northing, parseInt(zoneLetter), hemi);
            lat = latitude;
            lon = longitude;
        }

        setLatLon({ lat: lat.toFixed(6), lon: lon.toFixed(6) });

        // Requisição reversa para pegar nome do lugar
        const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );
        const data = await res.json();
        setPlace(data.display_name || 'Localização desconhecida');
    } catch (err) {
        alert('Formato inválido ou erro ao buscar o lugar!');
        setPlace('');
    }
};

export default handleConvert;