import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AnimacionRecapitulacion from './components/AnimacionRecapitulacion';
import AnimacionLista from './components/animacionLista';
import AnimacionTarea from './components/animacionTarea';
export default function App() {
  return (
    <View style={styles.container}>
<AnimacionTarea/>
    {/* <AnimacionLista/> */}
    {/* <StatusBar style="auto" /> */}
    {/* <AnimacionRecapitulacion></AnimacionRecapitulacion> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});