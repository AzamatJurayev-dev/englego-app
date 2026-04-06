import { getCategoryTheme, palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { AppIcon } from '@/src/components/ui/app-icon';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { Category } from '@/src/types/domain';
import { ArrowRight } from 'lucide-react-native';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';

type Props = {
  category: Category;
  lessonCount: number;
  completedCount: number;
  onPress: () => void;
  locked?: boolean;
  fullWidth?: boolean;
};

export function CategoryCard({ category, lessonCount, completedCount, onPress, locked = false, fullWidth = false }: Props) {
  const { width } = useWindowDimensions();
  const theme = getCategoryTheme(category.id);
  const progress = lessonCount === 0 ? 0 : (completedCount / lessonCount) * 100;
  const complete = completedCount === lessonCount && lessonCount > 0;
  const shouldUseFullWidth = fullWidth || width < 720;

  return (
    <Pressable
      onPress={onPress}
      disabled={locked}
      style={({ pressed }) => ({
        width: shouldUseFullWidth ? '100%' : '47.5%',
        minHeight: shouldUseFullWidth ? 214 : 228,
        borderRadius: 30,
        padding: shouldUseFullWidth ? spacing.lg : spacing.md,
        backgroundColor: palette.surface,
        borderWidth: 1,
        borderColor: palette.border,
        overflow: 'hidden',
        opacity: locked ? 0.74 : 1,
        transform: [{ scale: pressed ? 0.985 : 1 }],
        ...shadows.card,
      })}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 90,
          backgroundColor: theme.secondary,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: -20,
          right: -6,
          width: 110,
          height: 110,
          borderRadius: 999,
          backgroundColor: theme.primary,
          opacity: 0.18,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: spacing.md,
          right: spacing.md,
          paddingHorizontal: 10,
          paddingVertical: 7,
          borderRadius: radii.pill,
          backgroundColor: 'rgba(255,252,247,0.94)',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.5)',
        }}
      >
        <Text style={{ color: theme.accent, ...textStyles.caption }}>{complete ? 'COMPLETE' : `${Math.round(progress)}%`}</Text>
      </View>
      <View style={{ alignItems: 'flex-start', marginTop: spacing.sm }}>
        <AssetIllustration assetKey={category.coverAsset} size={80} />
      </View>
      <View style={{ marginTop: spacing.lg }}>
        <Text style={{ color: theme.accent, ...textStyles.caption }}>BO'LIM</Text>
        <Text style={{ color: theme.text, marginTop: 6, ...textStyles.cardTitle }}>{category.title}</Text>
        <Text numberOfLines={2} style={{ color: theme.text, opacity: 0.78, marginTop: 6, ...textStyles.bodySmall }}>{category.subtitle}</Text>
      </View>
      <View style={{ marginTop: 'auto', gap: spacing.sm }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: theme.text, ...textStyles.caption }}>{completedCount}/{lessonCount} dars</Text>
          <Text style={{ color: theme.accent, ...textStyles.caption }}>{locked ? "Yopiq" : "Ochiq"}</Text>
        </View>
        <ProgressBar progress={progress} color={theme.accent} tone={theme.secondary} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
          <Text style={{ color: theme.text, opacity: 0.78, ...textStyles.caption }}>{locked ? "Yopiq bo'lim" : 'Kirish mumkin'}</Text>
          {locked ? <Text style={{ color: theme.accent, ...textStyles.caption }}>...</Text> : <AppIcon icon={ArrowRight} size={18} color={theme.accent} />}
        </View>
      </View>
    </Pressable>
  );
}
