import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { Text, View } from 'react-native';

type Props = {
  label: string;
  value: string | number;
  assetKey: string;
  tint?: string;
};

export function RewardBadge({ label, value, assetKey, tint = palette.surface }: Props) {
  return (
    <View
      style={{
        flex: 1,
        minWidth: 0,
        borderRadius: radii.xl,
        backgroundColor: tint,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: palette.border,
        overflow: 'hidden',
        ...shadows.card,
      }}>
      <View
        style={{
          position: 'absolute',
          right: -16,
          top: -12,
          width: 72,
          height: 72,
          borderRadius: 999,
          backgroundColor: 'rgba(255,255,255,0.36)',
        }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <AssetIllustration assetKey={assetKey} size={52} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{label}</Text>
          <Text style={{ color: palette.text, marginTop: 2, ...textStyles.sectionTitle }}>{value}</Text>
          <Text style={{ color: palette.textMuted, marginTop: 2, ...textStyles.caption }}>reward status</Text>
        </View>
      </View>
    </View>
  );
}
