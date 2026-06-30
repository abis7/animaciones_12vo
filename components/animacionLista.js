import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'


const animacionLista = () => {

const[animacio1]=useState(new Animated.Value(0));
const[animacio2]=useState(new Animated.Value(-50));

useEffect(()=>{
    Animated.loop(
        Animated.sequence([
            Animated.timing(animacio2,{
                toValue:-30,
                duration:0
            }),
            Animated.timing(animacio1,{
                toValue:60,
                duration:500
            }),
            Animated.timing(animacio2,{
                toValue:30,
                duration:500
            }),
            Animated.timing(animacio1,{
                toValue:0,
                duration:500
            }),
             Animated.timing(animacio1,{
                toValue:-30,
                duration:500
            }),

        ])
    ).start()

},[])

const estiloAnimacion={
    transform:[
        {translateY: animacio1},
        {translateX: animacio2}
    ]
}

  return (
    <View>
        <Animated.View style={[styles.contenedor, estiloAnimacion]}></Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedor:{
        width:60,
        height:60,
        backgroundColor: 'cornflowerblue'
    },
})

export default animacionLista