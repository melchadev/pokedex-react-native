import React from 'react';

import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity
} from 'react-native';

const PokemonCard = ({ pokemon, index, onPress }) => {

    const pokemonId = index + 1;

    const imageUrl =
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

    return (

    <TouchableOpacity onPress={onPress}>

        <View style={styles.card}>

            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
            />

            <Text style={styles.id}>
                #{pokemonId}
            </Text>

            <Text style={styles.name}>
                {pokemon.name}
            </Text>

        </View>

</TouchableOpacity>

);

};

const styles = StyleSheet.create({

    card: {
        backgroundColor: '#ffffff',
        padding: 20,
        marginBottom: 20,
        borderRadius: 20,
        alignItems: 'center',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,

        elevation: 5
    },

    image: {
        width: 120,
        height: 120
    },

    id: {
        fontSize: 16,
        color: '#666',
        marginTop: 5
    },

    name: {
        fontSize: 24,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        marginTop: 10
    }

});

export default PokemonCard;