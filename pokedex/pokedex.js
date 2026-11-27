window.onload = () => {
  let botonBuscar = document.getElementById("search-btn");
  botonBuscar.onclick = onClickBuscar;
};

function buscarPokemon(nombreNum, callback) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${nombreNum}`, {
    method: "GET",
    headers: {
      'content-type': 'application/json'
    }
  }).then(response => {
    if (!response.ok) throw new Error("No encontrado");
    return response.json();
  })
    .then(pokemon => callback(pokemon))
    .catch(error => {
      let messageError = document.createElement("p");
      messageError.innerText = "No se pudo obtener el pokemon";
      document.body.appendChild(messageError);
    });
}

function onClickBuscar(evento) {
  let buscador = document.getElementsByName("buscador")[0] || document.getElementsByName("buscar")[0] || document.getElementById("search-input");

  let textoABuscar = buscador.value.trim().toLowerCase();

  if (textoABuscar !== "") {
    buscarPokemon(textoABuscar, mostrarPokemon);
  }
}

function mostrarPokemon(pokemon) {
  let nombrePokemonElement = document.getElementsByTagName("h2")[0];
  let imgPokemonElement = document.getElementsByTagName("img")[0];
  let dataPokemonElement = document.getElementById("pokemon-data");

  nombrePokemonElement.innerText = pokemon.name;
  imgPokemonElement.src = pokemon.sprites.front_default === null ? "https://placehold.co/600x400" : pokemon.sprites.front_default;

  if (dataPokemonElement) {
    dataPokemonElement.innerHTML = `<div class='data'><span>Altura:</span>${pokemon.height}</div>` +
      `<div class='data'><span>Ancho:</span>${pokemon.weight}</div>`;
  } else {
    document.getElementById("pokemon-id").innerText = pokemon.id;
    document.getElementById("pokemon-type").innerText = pokemon.types.map(t => t.type.name).join(", ");
    document.getElementById("pokemon-height").innerText = pokemon.height;
    document.getElementById("pokemon-weight").innerText = pokemon.weight;
  }
}
