import { View, StyleSheet, Animated, Dimensions } from 'react-native'
import React, { useEffect, useRef } from 'react'

const { height } = Dimensions.get('window');

const AnimacionTarea = () => {
  const animacionY = useRef(new Animated.Value(-100)).current;
  const animacionScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(animacionY, {
        toValue: height / 3,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(animacionScale, {
        toValue: 10,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(animacionScale, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(animacionY, {
        toValue: height + 100,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const estiloAnimacion = {
    transform: [
      { translateY: animacionY },
      { scale: animacionScale }
    ]
  };

  return (
    <View style={styles.pantalla}>
      <Animated.View style={[styles.cajaAzul, estiloAnimacion]} />
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  cajaAzul: {
    width: 40,
    height: 40,
    backgroundColor: 'dodgerblue',
    borderRadius: 4,
  },
});

export default AnimacionTarea;