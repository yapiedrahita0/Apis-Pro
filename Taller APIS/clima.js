const API_KEY = "8ddc60c11f58affad7403da169db526a";

async function buscarClima() {

    const ciudad = document.getElementById("ciudadInput").value.trim();
    const card = document.getElementById("climaCard");

    if (!ciudad) {
        alert("Ingresa una ciudad o ciudad,pais (Ej: Medellin,CO)");
        return;
    }

    try {

        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&appid=${API_KEY}&lang=es`
        );

        if (!res.ok) throw new Error("Ciudad no encontrada");

        const data = await res.json();

        card.innerHTML = `
            <div class="card">
                <h2>${data.name}, ${data.sys.country}</h2>
                <h1>${data.main.temp}°C</h1>
                <p>${data.weather[0].description}</p>
                <p>Humedad: ${data.main.humidity}%</p>
                <p>Viento: ${data.wind.speed} m/s</p>
            </div>
        `;

        localStorage.setItem("clima", JSON.stringify(data));

    } catch (error) {
        card.innerHTML = `<p>Ciudad no encontrada ❌</p>`;
        console.error(error);
    }
}