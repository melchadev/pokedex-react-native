import React from 'react';

import {
    View,
    TextInput,
    StyleSheet
} from 'react-native';

const SearchBar = ({ search, setSearch }) => {

    return (

        <View style={styles.container}>

            <TextInput
                style={styles.input}
                placeholder="Buscar Pokémon..."
                value={search}
                onChangeText={setSearch}
            />

        </View>

    );

};

const styles = StyleSheet.create({

    container: {
        marginBottom: 20
    },

    input: {
        backgroundColor: '#f1f1f1',
        padding: 15,
        borderRadius: 10,
        fontSize: 16
    }

});

export default SearchBar;