import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { Text, View } from 'react-native';

type Props = {
  message: string;
  accent?: string;
};

export function MascotBubble({ message, accent = palette.accent }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm }}>
      <AssetIllustration assetKey="mascot_sun" size={52} />
      <View
        style={{
          flex: 1,
          backgroundColor: palette.surface,
          borderRadius: radii.lg,
          padding: spacing.md,
          borderWidth: 1,
          borderColor: palette.border,
          ...shadows.soft,
        }}>
        <View
          style={{
            position: 'absolute',
            top: 14,
            left: -8,
            width: 18,
            height: 18,
            backgroundColor: palette.surface,
            borderLeftWidth: 1,
            borderBottomWidth: 1,
            borderColor: palette.border,
            transform: [{ rotate: '45deg' }],
          }}
        />
        <Text style={{ color: accent, ...textStyles.caption }}>ENGLEGO YORDAMCHISI</Text>
        <Text style={{ color: palette.text, marginTop: 4, ...textStyles.bodySmall }}>{message}</Text>
      </View>
    </View>
  );
}
