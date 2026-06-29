import { Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const Animacion = () => {
    // Inicializamos el valor de la animación en 0 (invisible)
    const [animacion] = useState(new Animated.Value(0))

    useEffect(() => {
        Animated.timing(animacion, { 
            toValue: 1,        // El valor al que va a llegar (completamente opaco)
            duration: 500,     // Tiempo en milisegundos
        }).start();
    }, [])

    return (
        <Animated.View style={{ opacity: animacion }}>
            <Text style={styles.texto}>Animation</Text>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    texto: {
        fontSize: 20,
        textAlign: 'center'
    }
})

export default Animacion