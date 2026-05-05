const apiKey = "b221957ee73704e6b359c704922d6432";

// 🌦️ CITY WEATHER
async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  document.getElementById("loading").innerText = "Loading... ⏳";

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

  const res = await fetch(url);
  const data = await res.json();

  document.getElementById("loading").innerText = "";

  if (data.cod != 200) {
    alert(data.message);
    return;
  }

  showWeather(data);
  getForecast(city);
}

// 📍 MY LOCATION WEATHER
function getLocationWeather() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported!");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    const url =
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();

    showWeather(data);
    getForecast(data.name);
  },
  () => {
    alert("Please allow location permission ❌");
  });
}

// 🌦️ SHOW WEATHER
function showWeather(data) {
  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = data.main.temp + "°C";
  document.getElementById("desc").innerText = data.weather[0].description;

  const icon = data.weather[0].icon;
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

// 📊 5 DAY FORECAST
async function getForecast(city) {
  const url =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city},IN&appid=${apiKey}&units=metric`;

  const res = await fetch(url);
  const data = await res.json();

  let output = "";

  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    output += `
      <div>
        <p>${day.main.temp}°C</p>
        <p>${day.weather[0].main}</p>
      </div>
    `;
  }

  document.getElementById("forecast").innerHTML = output;
}

// 🌙 DARK MODE
function toggleMode() {
  document.body.classList.toggle("dark");
}