module.exports = {
  preset: '@react-native/jest-preset', // React Native 0.88+ ships its Jest preset as a separate package
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|@reduxjs/toolkit|immer|lucide-react-native)'
  ],
  setupFiles: ['./jest-setup.js'],
};
