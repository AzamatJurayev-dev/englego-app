import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { ReactNode } from 'react';
import { Pressable, Text, View, ViewStyle } from 'react-native';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'soft';
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  icon?: ReactNode;
};

export function AppButton({ label, onPress, variant = 'primary', disabled = false, fullWidth = true, style, icon }: Props) {
  const config = {
    primary: { backgroundColor: palette.primary, textColor: palette.ink, borderColor: '#C9A068' },
    secondary: { backgroundColor: palette.secondary, textColor: '#FFFFFF', borderColor: palette.secondary },
    ghost: { backgroundColor: 'rgba(255,252,247,0.88)', textColor: palette.text, borderColor: palette.border },
    soft: { backgroundColor: palette.surfaceTint, textColor: palette.text, borderColor: palette.border },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        minHeight: 50,
        width: fullWidth ? '100%' : undefined,
        borderRadius: radii.md,
        backgroundColor: disabled ? palette.disabled : config.backgroundColor,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.md,
        borderWidth: 1,
        borderColor: disabled ? palette.disabled : config.borderColor,
        opacity: pressed ? 0.96 : 1,
        transform: [{ scale: pressed ? 0.985 : 1 }],
        shadowColor: variant === 'primary' ? palette.primaryDark : palette.ink,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: variant === 'ghost' ? 0.05 : 0.12,
        shadowRadius: 18,
        elevation: variant === 'ghost' ? 1 : 3,
        ...style,
      })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
        {icon ? <View style={{ opacity: disabled ? 0.55 : 1 }}>{icon}</View> : null}
        <Text style={{ color: disabled ? palette.textSoft : config.textColor, ...textStyles.body }}>{label}</Text>
      </View>
    </Pressable>
  );
}
