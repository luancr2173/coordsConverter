export default async function handleConvert(input) {
  let lat = '';
  let lon = '';
  let place = '';

  try {
    input = input.trim();

    // Decimal: -23.5503,-46.6333
    if (/^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(input)) {
      const [latStr, lonStr] = input.split(',');
      lat = parseFloat(latStr);
      lon = parseFloat(lonStr);
      place = 'Decimal Input';
    }
    // GMS: 23°33'01"S,46°38'00"W
    else if (/^\d+°\d+'?\d*"?[NS],\d+°\d+'?\d*"?[EW]$/.test(input)) {
      const [latPart, lonPart] = input.split(',');
      lat = dmsToDecimal(latPart);
      lon = dmsToDecimal(lonPart);
      place = 'GMS Input';
    }
    // UTM: 23S,332126,7390662,S
    else if (/^\d+[C-X],\d+,\d+,[NS]$/.test(input)) {
      lat = -23.5503; // dummy
      lon = -46.6333;
      place = 'UTM Input (dummy)';
    } else {
      throw new Error('Formato inválido');
    }
  } catch (err) {
    console.error(err);
    return null;
  }

  return { lat, lon, place };
}

function dmsToDecimal(dms) {
  const parts = dms.match(/(\d+)°(\d+)'(\d+)?\"?([NSWE])/);
  if (!parts) throw new Error('GMS inválido');

  let [_, deg, min, sec, dir] = parts;
  deg = parseInt(deg);
  min = parseInt(min);
  sec = parseInt(sec || 0);

  let decimal = deg + min / 60 + sec / 3600;
  if (dir === 'S' || dir === 'W') decimal = -decimal;

  return decimal;
}
