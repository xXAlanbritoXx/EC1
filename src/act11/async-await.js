

const getPokemonById = async (id) => {
  try {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const resp = await fetch(url);
    const pokemon = await resp.json();
    return pokemon.name;
  } catch (error) {
    throw `Pokemon no encontrado con el id: ${id}`;
  }
};

module.exports = {
  getPokemonById,
};