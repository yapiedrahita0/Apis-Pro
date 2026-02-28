async function buscarPokemon(){
    const name = document.getElementById("pokemonInput").value.toLowerCase();
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await res.json();

    const card = document.getElementById("pokemonCard");
    card.innerHTML=`
        <div class="card">
            <img src="${data.sprites.front_default}">
            <h2>${data.name}</h2>
            <p>Peso: ${data.weight}</p>
            <p>Altura: ${data.height}</p>
        </div>
    `;

    localStorage.setItem("pokemon",JSON.stringify(data));
}