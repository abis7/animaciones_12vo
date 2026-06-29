import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const Animacion3 = () => {

    const [animacion] = useState(new Animated.Value(14));

    useEffect(() => {
        Animated.timing(animacion, {
            toValue: 40,
            duration: 500,
            //useNativeDriver: true //depende de los fps que usea cada plataforma, osea el telefono, puede llegar a fallar con los tamaños de texto
        }).start();
    }, []);

    return (
        <View>
            <Animated.Text style={[styles.texto, { fontSize: animacion }]}>Animacion3</Animated.Text>
        </View>
    )
}

const styles = StyleSheet.create({
    texto: {
        fontSize: 30,
        textAlign: 'center'
    }
})

export default Animacion3