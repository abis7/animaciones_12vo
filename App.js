import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './screens/HomeScreen'
import PerfilScreens from './screens/PerfilScreen';
import ConfigScreen from './screens/ConfigScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName='Inicio' 
          screenOptions={{
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: '#F4511E',
            },
            headerTintColor: '#FFFFFF',
          }}
        >
          {/* Pantalla de Inicio */}
          <Stack.Screen
            name='Inicio'
            component={HomeScreen}
            options={{
              title: 'Menú principal',
              headerStyle: {
                backgroundColor: '#10B981',
              },
              headerTintColor: '#FFFFFF', 
            }}
          />

          <Stack.Screen 
            name='Mi Perfil' 
            component={PerfilScreens} 
            options={{ title: 'Mi Perfil' }}
          />

          <Stack.Screen 
            name='Config' 
            component={ConfigScreen} 
            options={{ title: 'Configuración' }}
          />

        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});