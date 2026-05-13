import React, { useEffect, useState } from 'react';

import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet
} from 'react-native';

import { getPokemonList } from '../services/pokemonService';

import PokemonCard from '../components/PokemonCard';

import SearchBar from '../components/SearchBar';

const HomeScreen = ({ navigation }) => {

    const [pokemonList, setPokemonList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {

        try {

            const data = await getPokemonList();
            setPokemonList(data);

        } catch (error) {

            setError('Error cargando Pokémon');

        } finally {

            setLoading(false);

        }

    };

    const filteredPokemon = pokemonList.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {

        return (

            <View style={styles.center}>
                <ActivityIndicator size="large" color="blue" />
                <Text>Cargando Pokémon...</Text>
            </View>

        );

    }

    if (error) {

        return (

            <View style={styles.center}>
                <Text>{error}</Text>
            </View>

        );

    }

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                Pokédex
            </Text>

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            {filteredPokemon.length === 0 ? (

    <View style={styles.center}>

        <Text>No se encontraron Pokémon</Text>

    </View>

) : (

    <FlatList
        data={filteredPokemon}
        keyExtractor={(item) => item.name}
        renderItem={({ item, index }) => (

            <PokemonCard
                pokemon={item}
                index={index}
                onPress={() =>
                    navigation.navigate('Detail', {
                        pokemonName: item.name,
                        pokemonId: index + 1
                    })
                }
            />

        )}
    />

)}

        </View>

    );

};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#eaf6ff'
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    }

});

export default HomeScreen;