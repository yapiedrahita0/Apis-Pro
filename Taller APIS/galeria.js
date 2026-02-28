async function cargarGaleria() {

    const grid = document.getElementById("galeriaGrid");
    const album = document.getElementById("albumInput").value.trim();

    grid.innerHTML = "";

    if (!album || album < 1 || album > 100) {
        grid.innerHTML = "<p>⚠ Ingresa un ID válido (1-100)</p>";
        return;
    }

    try {

        const response = await fetch(`https://jsonplaceholder.typicode.com/albums/${album}/photos`);
        const data = await response.json();

        if (!data.length) {
            grid.innerHTML = "<p>No hay imágenes para ese álbum</p>";
            return;
        }

        data.slice(0, 12).forEach((photo, index) => {

            const card = document.createElement("div");
            card.classList.add("card");

            const img = document.createElement("img");

            // 🔥 Imagen alternativa funcional
            img.src = `https://picsum.photos/300/200?random=${photo.id}`;

            const title = document.createElement("p");
            title.textContent = photo.title;

            card.appendChild(img);
            card.appendChild(title);
            grid.appendChild(card);
        });

    } catch (error) {
        grid.innerHTML = "<p>❌ Error cargando imágenes</p>";
        console.error(error);
    }
}