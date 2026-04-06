import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { Text, View } from 'react-native';

type Props = {
  label: string;
  value: string | number;
  tint?: string;
  assetKey?: string;
};

export function StatCard({ label, value, tint = palette.surface, assetKey = 'reward_badge' }: Props) {
  return (
    <View
      style={{
        flex: 1,
        minWidth: 0,
        backgroundColor: tint,
        borderRadius: radii.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: palette.border,
        overflow: 'hidden',
        ...shadows.card,
      }}>
      <View
        style={{
          position: 'absolute',
          left: -18,
          bottom: -20,
          width: 72,
          height: 72,
          borderRadius: 28,
          transform: [{ rotate: '18deg' }],
          backgroundColor: 'rgba(255,255,255,0.34)',
        }}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{label}</Text>
        <AssetIllustration assetKey={assetKey} size={42} />
      </View>
      <Text style={{ color: palette.text, marginTop: spacing.sm, ...textStyles.pageTitle }}>{value}</Text>
    </View>
  );
}
