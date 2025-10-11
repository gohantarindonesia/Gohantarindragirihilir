const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Tambahkan konfigurasi khusus Anda di sini jika perlu
// config.resolver.assetExts.push(...);

module.exports = config;