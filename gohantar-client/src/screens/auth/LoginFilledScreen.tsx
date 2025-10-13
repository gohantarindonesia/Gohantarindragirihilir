
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LoginFilledScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Login Filled Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoginFilledScreen;
