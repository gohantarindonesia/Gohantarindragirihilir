
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OtpFilledScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Otp Filled Screen</Text>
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

export default OtpFilledScreen;
