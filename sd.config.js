module.exports = {
  source: ['tokens.json'],
  platforms: {
    'react-native': {
      transformGroup: 'react-native',
      buildPath: 'src/styles/',
      files: [{
        destination: 'tokens.js',
        format: 'javascript/es6'
      }]
    }
  }
};
