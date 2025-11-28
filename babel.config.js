module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for expo-router
      'expo-router/babel',
      // Required for Drawer navigation (and other animations)
      'react-native-reanimated/plugin', // Make sure this plugin is last
    ],
  };
};