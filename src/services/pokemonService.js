const BASE_URL = 'https://pokeapi.co/api/v2';

export const getPokemonList = async () => {

    try {

        const response = await fetch(`${BASE_URL}/pokemon?limit=20`);

        const data = await response.json();

        return data.results;

    } catch (error) {

        console.error('Error obteniendo Pokémon:', error);

        throw error;

    }

};