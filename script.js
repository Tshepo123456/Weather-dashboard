const weatherThemes = {
    'Clear': {
        bgGradient: 'linear-gradient(135deg, #FFD89B 0%, #FFA500 50%, #FF6B6B 100%)',
        shadowColor: 'rgba(255, 165, 0, 0.4)',
        accentColor: '#FFD700',
        bgImage: 'linear-gradient(135deg, rgba(255, 182, 193, 0.4), rgba(255, 214, 165, 0.4))',
        animation: 'none'
    },
    'Clouds': {
        bgGradient: 'linear-gradient(135deg, #9FA8DA 0%, #7986CB 50%, #5C6BC0 100%)',
        shadowColor: 'rgba(156, 168, 218, 0.4)',
        accentColor: '#B0BEC5',
        bgImage: 'linear-gradient(135deg, rgba(207, 216, 220, 0.3), rgba(176, 190, 197, 0.3))',
        animation: 'none'
    },
    'Rain': {
        bgGradient: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2C5AA0 100%)',
        shadowColor: 'rgba(74, 144, 226, 0.4)',
        accentColor: '#64B5F6',
        bgImage: 'linear-gradient(135deg, rgba(66, 133, 244, 0.3), rgba(51, 122, 183, 0.3))',
        animation: 'rain'
    },
    'Drizzle': {
        bgGradient: 'linear-gradient(135deg, #80DEEA 0%, #4DD0E1 50%, #26C6DA 100%)',
        shadowColor: 'rgba(128, 222, 234, 0.4)',
        accentColor: '#B2EBF2',
        bgImage: 'linear-gradient(135deg, rgba(128, 222, 234, 0.3), rgba(77, 208, 225, 0.3))',
        animation: 'rain'
    },
    'Thunderstorm': {
        bgGradient: 'linear-gradient(135deg, #424242 0%, #1A1A1A 50%, #0D0D0D 100%)',
        shadowColor: 'rgba(66, 66, 66, 0.6)',
        accentColor: '#FFD700',
        bgImage: 'linear-gradient(135deg, rgba(33, 33, 33, 0.6), rgba(13, 13, 13, 0.6))',
        animation: 'rain'
    },
    'Snow': {
        bgGradient: 'linear-gradient(135deg, #E0F7FA 0%, #B3E5FC 50%, #81D4FA 100%)',
        shadowColor: 'rgba(224, 247, 250, 0.4)',
        accentColor: '#FFFFFF',
        bgImage: 'linear-gradient(135deg, rgba(224, 247, 250, 0.4), rgba(179, 229, 252, 0.4))',
        animation: 'snow'
    },
    'Mist': {
        bgGradient: 'linear-gradient(135deg, #CFD8DC 0%, #B0BEC5 50%, #90A4AE 100%)',
        shadowColor: 'rgba(207, 216, 220, 0.4)',
        accentColor: '#ECEFF1',
        bgImage: 'linear-gradient(135deg, rgba(207, 216, 220, 0.5), rgba(144, 164, 174, 0.5))',
        animation: 'none'
    },
    'Smoke': {
        bgGradient: 'linear-gradient(135deg, #757575 0%, #616161 50%, #424242 100%)',
        shadowColor: 'rgba(117, 117, 117, 0.4)',
        accentColor: '#BDBDBD',
        bgImage: 'linear-gradient(135deg, rgba(117, 117, 117, 0.4), rgba(66, 66, 66, 0.4))',
        animation: 'none'
    },
    'Haze': {
        bgGradient: 'linear-gradient(135deg, #A1887F 0%, #795548 50%, #5D4037 100%)',
        shadowColor: 'rgba(161, 136, 127, 0.4)',
        accentColor: '#D7CCC8',
        bgImage: 'linear-gradient(135deg, rgba(161, 136, 127, 0.3), rgba(121, 85, 72, 0.3))',
        animation: 'none'
    },
    'Dust': {
        bgGradient: 'linear-gradient(135deg, #D7CCC8 0%, #BCAAA4 50%, #A1887F 100%)',
        shadowColor: 'rgba(215, 204, 200, 0.4)',
        accentColor: '#EFEBE9',
        bgImage: 'linear-gradient(135deg, rgba(215, 204, 200, 0.3), rgba(161, 136, 127, 0.3))',
        animation: 'none'
    },
    'Fog': {
        bgGradient: 'linear-gradient(135deg, #B0BEC5 0%, #90A4AE 50%, #78909C 100%)',
        shadowColor: 'rgba(176, 190, 197, 0.4)',
        accentColor: '#ECEFF1',
        bgImage: 'linear-gradient(135deg, rgba(176, 190, 197, 0.5), rgba(120, 144, 156, 0.5))',
        animation: 'none'
    },
    'Sand': {
        bgGradient: 'linear-gradient(135deg, #FFB74D 0%, #FFA726 50%, #FF9800 100%)',
        shadowColor: 'rgba(255, 183, 77, 0.4)',
        accentColor: '#FFE0B2',
        bgImage: 'linear-gradient(135deg, rgba(255, 183, 77, 0.3), rgba(255, 152, 0, 0.3))',
        animation: 'none'
    },
    'Ash': {
        bgGradient: 'linear-gradient(135deg, #9E9E9E 0%, #757575 50%, #424242 100%)',
        shadowColor: 'rgba(158, 158, 158, 0.4)',
        accentColor: '#E0E0E0',
        bgImage: 'linear-gradient(135deg, rgba(158, 158, 158, 0.3), rgba(66, 66, 66, 0.3))',
        animation: 'none'
    },
    'Squall': {
        bgGradient: 'linear-gradient(135deg, #37474F 0%, #263238 50%, #0D1B1F 100%)',
        shadowColor: 'rgba(55, 71, 79, 0.4)',
        accentColor: '#B0BEC5',
        bgImage: 'linear-gradient(135deg, rgba(55, 71, 79, 0.4), rgba(13, 27, 31, 0.4))',
        animation: 'rain'
    },
    'Tornado': {
        bgGradient: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #0D0D0D 100%)',
        shadowColor: 'rgba(26, 26, 26, 0.6)',
        accentColor: '#FF5252',
        bgImage: 'linear-gradient(135deg, rgba(26, 26, 26, 0.6), rgba(13, 13, 13, 0.6))',
        animation: 'rain'
    }
};

const weatherIcons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Smoke': '💨',
    'Haze': '🌫️',
    'Dust': '💨',
    'Fog': '🌫️',
    'Sand': '💨',
    'Ash': '💨',
    'Squall': '💨',
    'Tornado': '🌪️'
};

function applyWeatherTheme(weatherType) {
    const theme = weatherThemes[weatherType] || weatherThemes['Clouds'];
    const bgElement = document.getElementById('bgAnimation');
    const weatherBgLayer = document.getElementById('weatherBg');
    const body = document.body;

    bgElement.style.background = theme.bgGradient;
    body.style.background = theme.bgGradient;
    weatherBgLayer.style.backgroundImage = theme.bgImage;

    // Show/hide weather background layer
    setTimeout(() => {
        weatherBgLayer.classList.add('active');
    }, 100);

    // Create weather animations
    createWeatherAnimation(weatherType, theme.animation);

    // Update planet colors dynamically
    updatePlanetColors(theme.shadowColor);
}

function createWeatherAnimation(weatherType, animationType) {
    const rainContainer = document.getElementById('rainContainer');
    rainContainer.innerHTML = '';

    if (animationType === 'rain') {
        for (let i = 0; i < 80; i++) {
            const raindrop = document.createElement('div');
            raindrop.className = 'raindrop';
            raindrop.style.left = Math.random() * 100 + '%';
            raindrop.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
            raindrop.style.animationDelay = Math.random() * 2 + 's';
            raindrop.style.animation = `rain ${Math.random() * 0.5 + 0.5}s linear infinite`;
            rainContainer.appendChild(raindrop);
        }
    } else if (animationType === 'snow') {
        for (let i = 0; i < 50; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'raindrop';
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.width = Math.random() * 3 + 2 + 'px';
            snowflake.style.height = snowflake.style.width;
            snowflake.style.borderRadius = '50%';
            snowflake.style.background = 'rgba(255, 255, 255, 0.8)';
            snowflake.style.animationDuration = (Math.random() * 3 + 3) + 's';
            snowflake.style.animationDelay = Math.random() * 2 + 's';
            snowflake.style.animation = `snow ${Math.random() * 3 + 3}s linear infinite`;
            rainContainer.appendChild(snowflake);
        }
    }
}

function updatePlanetColors(shadowColor) {
    const planets = document.querySelectorAll('.planet');
    planets.forEach((planet) => {
        planet.style.boxShadow = `inset -2px -2px 10px rgba(0, 0, 0, 0.4), inset 2px 2px 10px rgba(255, 255, 255, 0.2), 0 0 50px ${shadowColor}`;
    });
}

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city.trim()) {
        document.getElementById("weatherResult").innerHTML = `<p style="color: #ff6e7f;">Please enter a city name!</p>`;
        return;
    }

    // Show loading state
    document.getElementById("weatherResult").innerHTML = `<p class="placeholder-text">🔄 Loading weather data...</p>`;

    const apiKey = "32bfb9d394438b181dd607129f2a5c80";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    console.log('Fetching URL:', url);

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log('Response Status:', response.status);
        console.log('API Response:', data);

        if (data.main) {
            const weatherType = data.weather[0].main;
            const weatherIcon = weatherIcons[weatherType] || '🌤️';

            // Apply weather-based theme
            applyWeatherTheme(weatherType);

            document.getElementById("weatherResult").innerHTML = `
                <h2><span class="weather-icon">${weatherIcon}</span>${data.name}, ${data.sys.country}</h2>
                <p>${Math.round(data.main.temp)}°C</p>
                <div class="weather-info">
                    <p><span class="info-icon">🌡️</span><strong>Temperature:</strong><br>${data.main.temp}°C (feels like ${data.main.feels_like}°C)</p>
                    <p><span class="info-icon">☁️</span><strong>Condition:</strong><br>${data.weather[0].description}</p>
                    <p><span class="info-icon">💨</span><strong>Wind Speed:</strong><br>${data.wind.speed} m/s</p>
                    <p><span class="info-icon">💧</span><strong>Humidity:</strong><br>${data.main.humidity}%</p>
                    <p><span class="info-icon">🔽</span><strong>Pressure:</strong><br>${data.main.pressure} hPa</p>
                    <p><span class="info-icon">👁️</span><strong>Visibility:</strong><br>${(data.visibility / 1000).toFixed(1)} km</p>
                </div>
            `;
        } else if (data.message) {
            document.getElementById("weatherResult").innerHTML = `<p style="color: #ff9a9a;">❌ ${data.message}</p>`;
        } else {
            document.getElementById("weatherResult").innerHTML = `<p style="color: #ff9a9a;">❌ Unable to fetch weather data</p>`;
        }
    } catch (error) {
        console.error('Fetch Error:', error);
        document.getElementById("weatherResult").innerHTML = `<p style="color: #ff9a9a;">❌ Network error: ${error.message}</p>`;
    }
}

// Allow Enter key to search
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById("cityInput").addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            getWeather();
        }
    });
});
