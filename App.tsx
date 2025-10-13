<<<<<<< HEAD
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
=======
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';
import { useNotificationListener } from './src/hooks/useNotificationListener';

const App = () => {
  useNotificationListener();
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}

export default App;
>>>>>>> b3a3d115cae51ce471f01cf6bc26f5e8698b3ad6
