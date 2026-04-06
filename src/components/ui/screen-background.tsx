import { palette, radii } from '@/src/core/theme/tokens';
import { ReactNode } from 'react';
import { View } from 'react-native';

type Props = {
  children: ReactNode;
  accent?: string;
};

export function ScreenBackground({ children, accent = palette.sky }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 220,
          backgroundColor: palette.surfaceSoft,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: -80,
          right: -40,
          width: 220,
          height: 220,
          borderRadius: 999,
          backgroundColor: accent,
          opacity: 0.15,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: 100,
          left: -50,
          width: 180,
          height: 180,
          borderRadius: 999,
          backgroundColor: palette.glow,
          opacity: 0.6,
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -50,
          left: -24,
          width: 150,
          height: 150,
          borderRadius: radii.xl,
          backgroundColor: palette.surface,
          opacity: 0.7,
          transform: [{ rotate: '22deg' }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 120,
          right: -20,
          width: 110,
          height: 110,
          borderRadius: 999,
          backgroundColor: palette.secondary,
          opacity: 0.06,
        }}
      />
      {children}
    </View>
  );
}
