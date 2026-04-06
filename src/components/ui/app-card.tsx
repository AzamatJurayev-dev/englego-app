import { palette, radii, shadows, spacing } from '@/src/core/theme/tokens';
import { PropsWithChildren } from 'react';
import { View, ViewStyle } from 'react-native';

type Props = PropsWithChildren<{
  style?: ViewStyle;
  color?: string;
}>;

export function AppCard({ children, style, color = palette.surface }: Props) {
  return (
    <View
      style={{
        borderRadius: radii.lg,
        padding: spacing.lg,
        backgroundColor: color,
        borderWidth: 1,
        borderColor: palette.border,
        ...shadows.card,
        ...style,
      }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.7)',
        }}
      />
      {children}
    </View>
  );
}
