module.exports = {
  preset: 'jest-expo',
  watchman: false,
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|react-native-toast-notifications|formik)',
  ],
  moduleNameMapper: {
    '^@expo/vector-icons$': '<rootDir>/test/mocks/expoVectorIcons.js',
    '^@env$': '<rootDir>/test/mocks/env.js',
  },
  setupFiles: ['./test/setup.js'],
};
