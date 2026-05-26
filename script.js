
const API_BASE = "./api";

let currentPage = 1;

async function loadWeather() {
  const response = await fetch(`${API_BASE}/weather.json`);
  const data = await response.json();

  const weatherContainer = document.getElementById("weather");
  weatherContainer.innerHTML = "";

  data.forEach(item => {
    weatherContainer.innerHTML += `
      <div class="weather-card">
        <h3>${item.date}</h3>
        <p><strong>Status:</strong> ${item.status}</p>
        <p><strong>Temperature:</strong> ${item.lower_temperature}°C - ${item.upper_temperature}°C</p>
      </div>
    `;
  });
}

async function loadCarparks() {
  const response = await fetch(`${API_BASE}/carparks.json`);
  const data = await response.json();

  const carparkContainer = document.getElementById("carparks");
  carparkContainer.innerHTML = "";

  Object.entries(data).forEach(([name, info]) => {
    const statusClass = info.availableSpaces > 10 ? "available" : "low";

    carparkContainer.innerHTML += `
      <div class="carpark-card">
        <h3>${name}</h3>
        <p>${info.location}</p>
        <p class="${statusClass}">
          Available Spaces: ${info.availableSpaces}
        </p>
      </div>
    `;
  });

  setupSearch(data);
}

function setupSearch(data) {
  const searchInput = document.getElementById("search");

  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll(".carpark-card");

    cards.forEach(card => {
      const title = card.querySelector("h3").innerText.toLowerCase();
      card.style.display = title.includes(value) ? "block" : "none";
    });
  });
}

async function loadEvents(page = 1) {
  currentPage = page;

  const response = await fetch(`${API_BASE}/events.json?page=${page}`);
  const data = await response.json();

  renderEvents(data.events);
  document.getElementById("pageNumber").innerText = page;
}

async function filterEvents() {
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  let url = `${API_BASE}/events.json?page=1`;

  if(start && end){
    url += `&beginning_date=${start}&ending_date=${end}`;
  }

  const response = await fetch(url);
  const data = await response.json();

  renderEvents(data.events);
}

function renderEvents(events){
  const eventsContainer = document.getElementById("events");
  eventsContainer.innerHTML = "";

  events.forEach(event => {
    eventsContainer.innerHTML += `
      <div class="event-card">
        <img src="${API_BASE}${event.image.replace('/module_d_api.php','')}" alt="${event.title}">
        <div class="event-content">
          <h3>${event.title}</h3>
          <p>${event.date}</p>
        </div>
      </div>
    `;
  });
}

function nextPage(){
  currentPage++;
  loadEvents(currentPage);
}

function prevPage(){
  if(currentPage > 1){
    currentPage--;
    loadEvents(currentPage);
  }
}

loadWeather();
loadCarparks();
loadEvents();
