import React, { useEffect, useState } from 'react';

import {
    View,
    Text,
    Image,
    StyleSheet,
    ActivityIndicator,
    ScrollView
} from 'react-native';

const DetailScreen = ({ route }) => {

    const { pokemonName, pokemonId } = route.params;

    const [pokemon, setPokemon] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchPokemon();

    }, []);

    const fetchPokemon = async () => {

        try {

            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
            );

            const data = await response.json();

            setPokemon(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <View style={styles.center}>

                <ActivityIndicator size="large" color="blue" />

            </View>

        );

    }

    const imageUrl =
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

    return (

        <ScrollView style={styles.container}>

            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
            />

            <Text style={styles.name}>
                {pokemon.name}
            </Text>

            <Text style={styles.text}>
                ID: {pokemon.id}
            </Text>

            <Text style={styles.text}>
                Altura: {pokemon.height}
            </Text>

            <Text style={styles.text}>
                Peso: {pokemon.weight}
            </Text>

            <Text style={styles.subtitle}>
                Tipos
            </Text>

            {pokemon.types.map((typeInfo) => (

                <Text
                    key={typeInfo.type.name}
                    style={styles.text}
                >
                    {typeInfo.type.name}
                </Text>

            ))}

            <Text style={styles.subtitle}>
                Habilidades
            </Text>

            {pokemon.abilities.map((abilityInfo) => (

                <Text
                    key={abilityInfo.ability.name}
                    style={styles.text}
                >
                    {abilityInfo.ability.name}
                </Text>

            ))}

        </ScrollView>

    );

};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#ffffff'
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    image: {
        width: 200,
        height: 200,
        alignSelf: 'center'
    },

    name: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        textTransform: 'capitalize',
        marginBottom: 20
    },

    subtitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10
    },

    text: {
        fontSize: 18,
        marginBottom: 5,
        textTransform: 'capitalize'
    }

});

export default DetailScreen;