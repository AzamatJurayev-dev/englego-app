import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  assetKey?: string;
  accent?: string;
  extra?: ReactNode;
};

export function HeroBanner({ eyebrow, title, subtitle, assetKey = 'mascot_sun', accent = palette.primary, extra }: Props) {
  return (
    <View
      style={{
        borderRadius: radii.xl,
        backgroundColor: palette.surface,
        padding: spacing.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: palette.border,
        ...shadows.card,
      }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.72)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 120,
          height: 120,
          borderRadius: 999,
          backgroundColor: accent,
          opacity: 0.08,
          right: -24,
          top: -24,
        }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
        <View style={{ flex: 1 }}>
          {eyebrow ? <Text style={{ color: palette.primaryDark, marginBottom: spacing.xs, ...textStyles.caption }}>{eyebrow}</Text> : null}
          <Text style={{ color: palette.text, ...textStyles.hero }}>{title}</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.sm, ...textStyles.body }}>{subtitle}</Text>
          {extra ? <View style={{ marginTop: spacing.lg }}>{extra}</View> : null}
        </View>
        <AssetIllustration assetKey={assetKey} size={88} />
      </View>
    </View>
  );
}
