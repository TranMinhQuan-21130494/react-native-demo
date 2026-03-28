import { Slot } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

// Force light mode globally
export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === 'web') {
      // Override prefers-color-scheme to always be light
      const style = document.createElement('style');
      style.innerHTML = ':root { color-scheme: light !important; }';
      document.head.appendChild(style);
    }
  }, []);
  return <Slot />;
}