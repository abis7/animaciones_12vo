import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native';

const Animacion5 = () => {

    const [animacion] = useState(new Animated.Value(1));

    const presionaBoton = () => {
        Animated.spring(animacion, {
            toValue: 0.8,
            useNativeDriver: true
        }).start();
    };

    const soltarBoton = () => {
        Animated.spring(animacion, {
            toValue: 1,
            useNativeDriver: true,
            friction: 4,
            tension: 10
        }).start();
    };

    const estiloAnimacion = {
        transform: [{
            scale: animacion
        }]
    }

    return (
        <View style={styles.contenedor}>
            <TouchableWithoutFeedback
                onPressIn={() => presionaBoton()}
                onPressOut={() => soltarBoton()}
            >
                <Animated.View style={[styles.btn, estiloAnimacion]}>
                    <Text style={styles.texto}> Iniciar sesion </Text>
                </Animated.View>
            </TouchableWithoutFeedback>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        alignItems: 'center'
    },
    btn: {
        backgroundColor: 'cornflowerblue', // Azul aciano
        width: 280,
        height: 80,
        justifyContent: 'center',          // Centra el texto verticalmente
        alignItems: 'center'               // Centra el texto horizontalmente
    },
    texto: {
        color: '#FFF',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        fontSize: 28
    }
})

export default Animacion5