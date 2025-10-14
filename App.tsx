
import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { store } from './src/store/store';
import AppNavigator from './src/navigation/AppNavigator';
import { theme } from './src/config/theme'; // Impor tema kustom

const App = () => {
  // useNotificationListener(); // Anda bisa mengaktifkan ini kembali jika diperlukan
  // useNotifications(); 

  return (
    <ReduxProvider store={store}>
      <PaperProvider theme={theme}>
        <AppNavigator />
      </PaperProvider>
    </ReduxProvider>
  );
}

export default App;
