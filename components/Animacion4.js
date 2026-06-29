import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const Animacion4 = () => {

    const [animacion] = useState(new Animated.Value(0));

    useEffect(() => {
        Animated.timing(animacion, {
            toValue: 360,
            duration: 500,
            useNativeDriver: true
        }).start();
    }, []);

    const interpolacion = animacion.interpolate({
        inputRange: [0, 360], //rangod e entrada de datos, cuales son las datos que va apder aceptar
        outputRange: ['0deg', '360deg'] //rangos de salida, cuales son las que puedes mandar
    })

    const estiloAnimacion = {
        transform: [{
            rotate: interpolacion //enlace entre interpolacion y el estilo
        }]
    }

    return (
        <View>
            <Animated.View style={[styles.caja, estiloAnimacion]}> </Animated.View>
        </View>
    )
}

const styles = StyleSheet.create({
    caja: {
        width: 100,
        height: 100,
        backgroundColor: 'blue'
    }
})

export default Animacion4