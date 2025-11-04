const poke_container = document.getElementById("poke-container");
const pokemon_count = 386;
const colors = {
  fire: "#fff",
  grass: "#fff",
  electric: "#fff",
  water: "#fff",
  ground: "#fff",
  rock: "#fff",
  bug: "#fff",
  dragon: "#fff",
  psychic: "#fff",
  fairy: "#fff",
  poison: "#fff",
  flying: "#fff",
  fighting: "#fff",
  ice: "#fff",
  normal: "#fff",
  ghost: "#fff",
  dark: "#fff",
  steel: "#fff",
};
  
const loader = document.querySelector(".lds-ring");

// Fetch and display all Pokémon
const fetchPokemons = async () => {
  loader.classList.add("ring-active");
  try {
    const res = await fetch(`/api/Pokemon`);
    if (!res.ok) throw new Error();
    const pokemons = await res.json();
    pokemons.forEach(createPokemonCard);
  } catch {
    poke_container.innerHTML = '<p>Failed to load Pokémon from database.</p>';
  } finally {
    loader.classList.remove('ring-active');
  }
};

const main_types = Object.keys(colors);

// Create a Pokémon card
const createPokemonCard = (pokemon) => {
  const pokemonEl = document.createElement("div");
  pokemonEl.classList.add("card");
  pokemonEl.id = pokemon.id;
  let name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
  if (name.length > 9) name = name.split("-")[0];
  const id = pokemon.id.toString().padStart(3, "0");
  const poke_types = [pokemon.type1, pokemon.type2].filter(Boolean);
  const type = poke_types[0]?.toLowerCase() || "normal";
  const color = colors[type] || "#fff";
  let frontImg = pokemon.imageUrl;
  pokemonEl.style.backgroundColor = color;
  const pokemonInnerHTML = `
    <div class="front side">
        <div class="img-container">
        <img class="image" src="${frontImg}" alt="${name}" data-id="${pokemon.id}">
        </div>
        <span class="number">#${id}</span>
        <h3 class="name">${name}</h3>
    </div>
  `;
  pokemonEl.innerHTML = pokemonInnerHTML;
  // Add click event to image for fullscreen modal
  const img = pokemonEl.querySelector(".image");
  img.addEventListener("click", () => showPokemonModal(pokemon));
  // Card container
  const pokemonElHolder = document.createElement("div");
  pokemonElHolder.classList.add("cardContainer");
  pokemonElHolder.appendChild(pokemonEl);
  poke_container.appendChild(pokemonElHolder);
};

// Show Pokémon modal
function showPokemonModal(pokemon) {
  let modal = document.getElementById("pokemon-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "pokemon-modal";
    Object.assign(modal.style, {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999
    });
    modal.innerHTML = `<div id="modal-content" style="background:#fff; border-radius:16px; padding:32px; max-width:90vw; max-height:90vh; overflow:auto; box-shadow:0 0 32px #000a; position:relative; text-align:center;">
      <button id="close-modal" style="position:absolute; top:16px; right:16px; font-size:2rem; background:none; border:none; cursor:pointer;">&times;</button>
      <img src="${pokemon.imageUrl || './Icons/default/pokeball.png'}" alt="${pokemon.name}" style="max-width:300px; width:80vw; height:auto; display:block; margin:0 auto 24px auto; border-radius:16px; box-shadow:0 0 16px #0006; background:#f8f8f8;">
      <div style="font-size:1.5rem; font-weight:bold; margin-bottom:8px;">${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}</div>
      <div style="margin-bottom:8px;"><b>ID:</b> ${pokemon.id}</div>
      <div style="margin-bottom:8px;"><b>HP:</b> ${pokemon.hp}</div>
      <div style="margin-bottom:8px;"><b>Attack:</b> ${pokemon.attack}</div>
      <div style="margin-bottom:8px;"><b>Defense:</b> ${pokemon.defense}</div>
      <div style="margin-bottom:8px;"><b>Types:</b> ${[pokemon.type1, pokemon.type2].filter(Boolean).join(', ')}</div>
      <div style="margin-bottom:8px;"><b>Description:</b> ${pokemon.description || ''}</div>
    </div>`;
    document.body.appendChild(modal);
    // Close on button click
    modal.querySelector("#close-modal").onclick = () => modal.remove();
    // Close on outside click
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }
}

fetchPokemons();

// Scroll to top button
window.addEventListener("scroll", () => {
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");
  scrollToTopBtn.style.display = window.scrollY > 100 ? "block" : "none";
});
document.getElementById("scrollToTopBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Scroll to bottom button
window.addEventListener("scroll", () => {
  const scrollToDownBtn = document.getElementById("scrollToDownBtn");
  scrollToDownBtn.style.display = window.scrollY > 100 ? "block" : "none";
});
document.getElementById("scrollToDownBtn").addEventListener("click", () => {
  window.scrollTo({ top: 999999, behavior: "smooth" });
});

// Search Pokémon by name, id, or type
function search_pokemon() {
  const input = document.getElementById("searchbar").value.trim().toLowerCase();
  const cards = document.getElementsByClassName("cardContainer");
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const cardEl = card.querySelector(".card");
    const name = cardEl.querySelector(".name")?.textContent.trim().toLowerCase() || "";
    const number = cardEl.querySelector(".number")?.textContent.replace("#", "").trim() || "";
    const id = parseInt(number, 10).toString();
    const typeDivs = cardEl.querySelectorAll(".poke__type__bg");
    const types = Array.from(typeDivs).map(div => div.classList[1]?.toLowerCase() || "");
    const matches =
      name.includes(input) ||
      id.includes(input) ||
      types.some(type => type.includes(input));
    card.style.display = (input === "" || matches) ? "block" : "none";
  }
}