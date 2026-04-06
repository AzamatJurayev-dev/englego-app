import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
};

export function EmptyState({ title, subtitle }: Props) {
  return (
    <View
      style={{
        alignItems: 'center',
        gap: spacing.md,
        paddingVertical: spacing.xxxl,
        paddingHorizontal: spacing.xl,
        backgroundColor: palette.surface,
        borderRadius: radii.xl,
        borderWidth: 1,
        borderColor: palette.border,
        ...shadows.card,
      }}>
      <AssetIllustration assetKey="mascot_sun" size={104} />
      <Text style={{ color: palette.primaryDark, textAlign: 'center', ...textStyles.caption }}>YANGI BOSQICHGA TAYYOR</Text>
      <Text style={{ color: palette.text, textAlign: 'center', ...textStyles.sectionTitle }}>{title}</Text>
      <Text style={{ color: palette.textSoft, textAlign: 'center', ...textStyles.body }}>{subtitle}</Text>
    </View>
  );
}
