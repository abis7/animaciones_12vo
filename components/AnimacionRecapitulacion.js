import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
} from "react-native";

const AnimatedImage = Animated.createAnimatedComponent(Animated.Image);
const AnimatedFlatList = Animated.createAnimatedComponent(Animated.FlatList);
const AnimatedSectionList = Animated.createAnimatedComponent(Animated.SectionList);

const imagenes = [
  {
    id: "1",
    uri: "https://png.pngtree.com/png-vector/20250930/ourmid/pngtree-silver-foil-number-1-balloon-png-image_17646914.webp",
  },
  {
    id: "2",
    uri: "https://cdn-icons-png.flaticon.com/512/6422/6422821.png",
  },
  {
    id: "3",
    uri: "https://cdn-icons-png.flaticon.com/256/6422/6422824.png",
  },
  {
    id: "4",
    uri: "https://cdn-icons-png.flaticon.com/512/11037/11037910.png",
  },
  {
    id: "5",
    uri: "https://static.vecteezy.com/system/resources/thumbnails/048/340/441/small/number-5-blue-jean-alphabet-dash-effect-png.png",
  },
  {
    id: "6",
    uri: "https://static.vecteezy.com/system/resources/thumbnails/011/298/044/small/3d-red-number-6-png.png",
  },
];

function AnimacionRecapitulacion() {
  const giro = useRef(new Animated.Value(-15)).current;
  const escala = useRef(new Animated.Value(1)).current;
  const opacidad = useRef(new Animated.Value(0)).current;
  const rebote = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(giro, {
          toValue: 15,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(giro, {
          toValue: -15,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.timing(opacidad, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.spring(rebote, {
          toValue: 1.1,
          useNativeDriver: true,
        }),
        Animated.spring(rebote, {
          toValue: 0.8,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const secciones = [
    {
      title: "Números",
      data: imagenes,
    },
  ];

  return (
    <View style={styles.wrapper}>
      <Animated.ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer} 
        onScroll={() => {
          Animated.spring(escala, {
            toValue: 1.2,
            useNativeDriver: true,
          }).start();
        }}
        onScrollEndDrag={() => {
          Animated.spring(escala, {
            toValue: 1,
            useNativeDriver: true,
          }).start();
        }}
        scrollEventThrottle={16}
      >
        <Text style={styles.titulo}>Image</Text>

        <AnimatedImage
          source={{ uri: imagenes[0].uri }}
          style={[
            styles.imagenGrande,
            {
              transform: [
                {
                  rotate: giro.interpolate({
                    inputRange: [-15, 15],
                    outputRange: ["-15deg", "15deg"],
                  }),
                },
              ],
            },
          ]}
        />

        <Text style={styles.titulo}>ScrollView</Text>

        <AnimatedImage
          source={{ uri: imagenes[1].uri }}
          style={[
            styles.imagenGrande,
            {
              transform: [{ scale: escala }],
            },
          ]}
        />

        <Text style={styles.titulo}>FlatList</Text>

        <AnimatedFlatList
          data={imagenes}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AnimatedImage
              source={{ uri: item.uri }}
              style={[
                styles.imagenLista,
                {
                  opacity: opacidad,
                },
              ]}
            />
          )}
        />

        <Text style={styles.titulo}>SectionList</Text>

        <AnimatedSectionList
          sections={secciones}
          keyExtractor={(item) => item.id}
       
          renderItem={({ item }) => (
            <AnimatedImage
              source={{ uri: item.uri }}
              style={[
                styles.imagenLista,
                {
                  transform: [{ scale: rebote }],
                },
              ]}
            />
          )}
        />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    flexGrow: 1,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 10,
  },
  imagenGrande: {
    width: 120,
    height: 120,
    alignSelf: "center",
    resizeMode: "contain",
    marginBottom: 20,
  },
  imagenLista: {
    width: 80,
    height: 80,
    margin: 10,
    resizeMode: "contain",
  },
});

export default AnimacionRecapitulacion;