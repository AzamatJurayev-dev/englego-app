import { navTheme } from '@/src/core/theme/tokens';
import { ThemeProvider } from '@react-navigation/native';
import { PropsWithChildren } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <ThemeProvider value={navTheme}>{children}</ThemeProvider>
    </SafeAreaProvider>
  );
}

