// Building Finder for the fictional Sample College.
// The buildings sit near latitude 0, longitude 0 (open ocean), so they cannot point to a real campus.
// No map service, account or API key is used. Never put a key or your real location in this code.
const buildings = [
  { name: 'Library', lat: 0.0012, lon: 0.0005 },
  { name: 'Science block', lat: -0.0004, lon: 0.0009 },
  { name: 'Canteen', lat: 0.0002, lon: -0.0003 }
];

// Distance in metres between two { lat, lon } points (haversine formula). This helper is complete.
function distanceMetres(a, b) {
  const earthRadius = 6371000;
  const toRadians = degrees => degrees * Math.PI / 180;
  const dLat = toRadians(b.lat - a.lat);
  const dLon = toRadians(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

const message = document.getElementById('message');
const results = document.getElementById('results');

function showList(here) {
  results.replaceChildren();

  // TODO 3 complete: name + distance, sort nearest first, round to whole metres
  const ranked = buildings.map(b => ({
    name: b.name,
    metres: distanceMetres(here, b)
  })).sort((a, b) => a.metres - b.metres);

  for (const item of ranked) {
    const li = document.createElement('li');
    li.textContent = item.name + ' - ' + Math.round(item.metres) + ' m';
    results.append(li);
  }

  message.textContent = 'Nearest buildings (simulated location). Distances are approximate.';
}

function showError(error) {
  // TODO 2 complete: clear message per error.code
  if (error.code === 1) {
    message.textContent = 'Location permission was refused. To try again, click the site controls (lock/info icon) in the address bar, set Location to Allow, then tap the button once more.';
  } else if (error.code === 2) {
    message.textContent = 'Your position is currently unavailable. Check that location services are on, or set a simulated location in DevTools > Sensors, then try again.';
  } else if (error.code === 3) {
    message.textContent = 'The location request timed out. Move to a clearer signal or set a simulated location in DevTools > Sensors, then tap the button again.';
  } else {
    message.textContent = 'Could not get a location (error ' + error.code + '). Please try again.';
  }
}

document.getElementById('find').addEventListener('click', () => {
  if (location.protocol === 'file:') {
    message.textContent = 'Start serve.py, then visit http://127.0.0.1:8091. Browsers limit location on pages opened as files.';
    return;
  }
  if (!('geolocation' in navigator)) {
    message.textContent = 'This browser cannot share a location.';
    return;
  }

  // TODO 1 complete: request location only after the button is tapped
  message.textContent = 'Requesting location…';
  results.replaceChildren();

  navigator.geolocation.getCurrentPosition(
    position => {
      showList({
        lat: position.coords.latitude,
        lon: position.coords.longitude
      });
    },
    showError,
    { timeout: 10000, enableHighAccuracy: false, maximumAge: 0 }
  );
});

console.log('Building Finder ready. Location is requested only after a tap. TODOs 1–3 complete.');
