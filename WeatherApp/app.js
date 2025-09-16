
const API_KEY = '87b627bc4eb97028721fc1477967d456';
const UNITS = 'metric';
const DEFAULT_CITY = localStorage.getItem('lastCity') || 'Karachi';

const BG = {
    Clear: 'https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80',
    Clouds: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
    Rain: 'https://images.unsplash.com/photo-1527761939622-9119094630cf?auto=format&fit=crop&w=1600&q=80',
    Drizzle: 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1600&q=80',
    Thunderstorm: 'https://images.unsplash.com/photo-1505483531331-7f3f7f2879b5?auto=format&fit=crop&w=1600&q=80',
    Snow: 'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1600&q=80',
    Mist: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80',
    Haze: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80',
    Smoke: 'https://images.unsplash.com/photo-1506619216599-9d16b0e3b0b7?auto=format&fit=crop&w=1600&q=80',
    Default: 'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80'
};

const appEl = document.getElementById('app');
const bgEl = document.getElementById('bg');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locBtn = document.getElementById('locBtn');
const statusEl = document.getElementById('status');

const cityLabel = document.getElementById('cityLabel');
const timeLabel = document.getElementById('timeLabel');
const tempEl = document.getElementById('temp');
const descEl = document.getElementById('desc');
const feelsEl = document.getElementById('feels');
const coordsEl = document.getElementById('coords');
const iconImg = document.getElementById('iconImg');

const humEl = document.getElementById('hum');
const windEl = document.getElementById('wind');
const pressEl = document.getElementById('press');

const forecastList = document.getElementById('forecastList');
const forecastSource = document.getElementById('forecastSource');
const sunInfo = document.getElementById('sunInfo');

function setStatus(message, busy = false) {
    statusEl.innerHTML = '';
    if (busy) {
        const spinner = document.createElement('div');
        spinner.className = 'spinner';
        statusEl.appendChild(spinner);
    }
    const text = document.createElement('div');
    text.textContent = message;
    statusEl.appendChild(text);
}

function setBackground(weatherMain) {
    const url = BG[weatherMain] || BG.Default;
    bgEl.style.backgroundImage = `url('${url}')`;
    bgEl.style.transform = 'scale(1.03)';
    bgEl.style.filter = 'brightness(0.9) saturate(0.95)';
    setTimeout(() => {
        bgEl.style.transform = 'scale(1)';
    }, 800);
}

function formatTime(ts, tzOffsetSeconds) {
    const d = new Date((ts + (tzOffsetSeconds || 0)) * 1000);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function titleCase(s) {
    return s.split(' ').map(p => p[0]?.toUpperCase() + p.slice(1)).join(' ');
}

async function fetchCurrentWeather(q) {
    if (!q) return;
    try {
        setStatus('Fetching current weather...', true);
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=${UNITS}&appid=${API_KEY}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('City not found');
        const data = await res.json();
        renderCurrent(data);
        localStorage.setItem('lastCity', q);
        if (data.coord) fetchForecastByCoord(data.coord);
    } catch (err) {
        console.error(err);
        setStatus('Error: ' + (err.message || 'Failed to fetch'));
        clearDisplay();
    }
}

async function fetchCurrentByCoord(lat, lon) {
    try {
        setStatus('Fetching current weather...', true);
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${UNITS}&appid=${API_KEY}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Location weather unavailable');
        const data = await res.json();
        renderCurrent(data);
        localStorage.setItem('lastCity', data.name);
        if (data.coord) fetchForecastByCoord(data.coord);
    } catch (err) {
        setStatus('Error: ' + (err.message || 'Failed to fetch'));
        clearDisplay();
    }
}

async function fetchForecastByCoord({ lat, lon }) {
    try {
        forecastList.innerHTML = '';
        setStatus('Fetching forecast...', true);
        const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${UNITS}&appid=${API_KEY}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Forecast not available');
        const data = await res.json();
        renderForecast(data);
        setStatus('');
    } catch (err) {
        console.warn('forecast err', err);
        setStatus('Forecast: ' + (err.message || 'not available'));
    }
}

function renderCurrent(data) {
    if (!data || !data.main) return;
    const weather = Array.isArray(data.weather) ? data.weather[0] : null;
    const main = data.main;
    const wind = data.wind || {};
    const sys = data.sys || {};
    const tz = data.timezone || 0;

    cityLabel.textContent = `${data.name}${sys.country ? ', ' + sys.country : ''}`;
    const localTime = new Date(Date.now() + tz * 1000 - (new Date()).getTimezoneOffset() * 60000);
    timeLabel.textContent = localTime.toLocaleString([], { hour: '2-digit', minute: '2-digit', weekday: 'short', month: 'short', day: 'numeric' });

    tempEl.innerHTML = Math.round(main.temp) + '°' + (UNITS === 'metric' ? 'C' : 'F');
    descEl.textContent = weather ? titleCase(weather.description) : '—';
    feelsEl.textContent = 'Feels like ' + Math.round(main.feels_like) + '°';
    coordsEl.textContent = `Lat ${data.coord?.lat?.toFixed(2)}, Lon ${data.coord?.lon?.toFixed(2)}`;

    humEl.textContent = (main.humidity ?? '-') + '%';
    windEl.textContent = (wind.speed ?? '-') + (UNITS === 'metric' ? ' m/s' : ' mph');
    pressEl.textContent = (main.pressure ?? '-') + ' hPa';

    const iconCode = weather?.icon;
    if (iconCode) {
        iconImg.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        iconImg.alt = weather.description || 'weather icon';
    } else {
        iconImg.src = '';
        iconImg.alt = '';
    }

    if (sys.sunrise && sys.sunset) {
        sunInfo.textContent = `Sunrise ${formatTime(sys.sunrise, tz)} • Sunset ${formatTime(sys.sunset, tz)}`;
    } else {
        sunInfo.textContent = '—';
    }

    const mainKey = weather?.main || 'Default';
    setBackground(mainKey);

    setStatus('Updated');
}

function renderForecast(data) {
    if (!data || !Array.isArray(data.list)) {
        forecastList.innerHTML = '<div class="muted">No forecast</div>';
        return;
    }
    const items = data.list.slice(0, 8);
    forecastList.innerHTML = '';
    const tz = data.city?.timezone || 0;

    items.forEach(i => {
        const container = document.createElement('div');
        container.className = 'forecast-item';
        const t = new Date(i.dt * 1000 + tz * 1000);
        const timeStr = t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const icon = i.weather?.[0]?.icon;
        container.innerHTML = `
          <div style="font-weight:700">${timeStr}</div>
          <div style="margin:6px 0"><img src="https://openweathermap.org/img/wn/${icon}.png" alt="" /></div>
          <div style="font-weight:700">${Math.round(i.main.temp)}°</div>
          <div class="muted" style="margin-top:6px;font-size:12px">${i.weather?.[0]?.main || ''}</div>
        `;
        forecastList.appendChild(container);
    });

    forecastSource.textContent = data.city?.name || 'OpenWeatherMap';
}

function clearDisplay() {
    cityLabel.textContent = '—';
    timeLabel.textContent = '—';
    tempEl.textContent = '--°';
    descEl.textContent = '—';
    feelsEl.textContent = '—';
    coordsEl.textContent = '—';
    humEl.textContent = '--%';
    windEl.textContent = '--';
    pressEl.textContent = '--';
    iconImg.src = '';
    forecastList.innerHTML = '';
    sunInfo.textContent = '—';
    setBackground('Default');
}

searchBtn.addEventListener('click', () => {
    const v = searchInput.value.trim();
    if (!v) return;
    fetchCurrentWeather(v);
});
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const v = searchInput.value.trim();
        if (!v) return;
        fetchCurrentWeather(v);
    }
});

locBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        setStatus('Geolocation not supported by your browser');
        return;
    }
    setStatus('Getting your location...', true);
    navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        fetchCurrentByCoord(latitude, longitude);
    }, (err) => {
        setStatus('Location denied or unavailable');
    }, { timeout: 10000 });
});

(function init() {
    setBackground('Default');
    searchInput.value = DEFAULT_CITY;
    if (DEFAULT_CITY) {
        fetchCurrentWeather(DEFAULT_CITY);
    } else {
        clearDisplay();
    }
})();

window.addEventListener('load', () => {
    searchInput.focus();
});