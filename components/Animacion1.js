import { View, Text, Animated,StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const Animacion1 = () => {
const [animacion] = useState(new Animated.Value(0))
    useEffect(()=>{
        Animated.timing(animacion,{
            toValue:1, //el valor al que va a llegar
            duration:500 //tiempo de milisegundos
        }).start();
    }, [])
  return (
    <Animated.View style={{opacity:animacion}}>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
    texto:{
        fontSize:20,
        textAlign:'center'
    }
})
export default Animacion1