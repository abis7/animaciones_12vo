import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function flex() {
  return (
    <View style={styles.container}>

      <View style={styles.caja1}></View>
      <View style={styles.caja2}></View>
      <View style={styles.caja3}></View>
      <View style={styles.caja4}></View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, //Esto es para que abarque todo el espacio que queda disponible
    backgroundColor: 'blue',
    flexDirection: 'row',
    justifyContent:'flex-end' //distribucion entre los elementos

  },
  caja1: {
    padding: 20,
    backgroundColor: 'red',
  },

  caja2: {
    padding: 20,
    backgroundColor: 'yellow',
  },
  caja3: {
    padding: 20,
    backgroundColor: 'teal',
  },
  caja4: {
    padding: 20,
    backgroundColor: 'green',
  }
});
