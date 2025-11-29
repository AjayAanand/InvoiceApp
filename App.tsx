import React from 'react';
import { Provider as PaperProvider, DefaultTheme as PaperLight, MD3DarkTheme as PaperDark } from 'react-native-paper';
import { Appearance, useColorScheme } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? PaperDark : PaperLight;

  return (
    <PaperProvider theme={theme}>
      <HomeScreen />
    </PaperProvider>
  );
}