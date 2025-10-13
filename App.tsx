import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { store } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';
import { useNotificationListener } from './src/hooks/useNotificationListener';
import { theme } from './src/config/theme'; // <- Impor tema kustom

const App = () => {
  useNotificationListener();
  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={theme}> // <- Terapkan tema di sini
        <AppNavigator />
      </PaperProvider>
    </ReduxProvider>
  );
}

export default App;
