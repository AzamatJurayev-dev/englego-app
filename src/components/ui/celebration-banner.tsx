import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { Crown, Sparkles, Star } from 'lucide-react-native';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
};

export function CelebrationBanner({ title, subtitle }: Props) {
  return (
    <View
      style={{
        backgroundColor: palette.ink,
        borderRadius: radii.xl,
        padding: spacing.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(217,178,111,0.26)',
        ...shadows.floating,
      }}>
      <View style={{ position: 'absolute', top: 18, right: 18 }}>
        <AppIcon icon={Star} size={18} color={palette.accent} />
      </View>
      <View style={{ position: 'absolute', top: 44, left: 24 }}>
        <AppIcon icon={Sparkles} size={16} color="rgba(255,255,255,0.72)" />
      </View>
      <View
        style={{
          position: 'absolute',
          top: -28,
          right: -28,
          width: 132,
          height: 132,
          borderRadius: 999,
          backgroundColor: 'rgba(217,178,111,0.16)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: spacing.md,
          left: spacing.md,
          paddingHorizontal: spacing.sm,
          paddingVertical: 6,
          borderRadius: radii.pill,
          backgroundColor: 'rgba(255,255,255,0.08)',
          borderWidth: 1,
          borderColor: 'rgba(217,178,111,0.24)',
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.xs,
        }}>
        <AppIcon icon={Crown} size={14} color={palette.accent} />
        <Text style={{ color: palette.accent, ...textStyles.caption }}>MUKOFOT BOSQICHI</Text>
      </View>
      <View style={{ alignItems: 'center' }}>
        <AssetIllustration assetKey="reward_star" size={96} />
        <Text style={{ color: '#FFFFFF', marginTop: spacing.md, textAlign: 'center', ...textStyles.pageTitle }}>{title}</Text>
        <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, textAlign: 'center', ...textStyles.body }}>{subtitle}</Text>
      </View>
    </View>
  );
}
