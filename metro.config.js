<<<<<<< HEAD
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
=======
// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Hanya tambahkan konfigurasi di sini jika Anda benar-benar membutuhkannya
module.exports = config;
>>>>>>> b3a3d115cae51ce471f01cf6bc26f5e8698b3ad6
