import { getCategoryTheme, palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { Lesson, LessonProgress } from '@/src/types/domain';
import { Pressable, Text, View } from 'react-native';

type Props = {
  lesson: Lesson;
  progress?: LessonProgress;
  onPress: () => void;
};

export function LessonCard({ lesson, progress, onPress }: Props) {
  const locked = !progress?.unlocked;
  const theme = getCategoryTheme(lesson.categoryId);
  const cardProgress = progress?.completedLearn ? 100 : Math.min((progress?.completedGames ?? 0) * 35, 95);

  return (
    <Pressable
      disabled={locked}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: locked ? '#F3E9DE' : palette.surface,
        borderRadius: radii.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: palette.border,
        opacity: locked ? 0.84 : 1,
        overflow: 'hidden',
        transform: [{ scale: pressed ? 0.985 : 1 }],
        ...shadows.card,
      })}>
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
          top: -18,
          right: -12,
          width: 94,
          height: 94,
          borderRadius: 999,
          backgroundColor: theme.primary,
          opacity: locked ? 0.08 : 0.16,
        }}
      />
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <AssetIllustration assetKey={lesson.thumbnailAsset} size={78} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm }}>
            <Text style={{ flex: 1, color: palette.text, ...textStyles.cardTitle }}>{lesson.title}</Text>
            <Text style={{ color: theme.accent, ...textStyles.caption }}>{lesson.difficulty}</Text>
          </View>
          <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.bodySmall }}>{lesson.subtitle}</Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md }}>
            <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: radii.pill, backgroundColor: theme.secondary }}>
              <Text style={{ color: '#FFFFFF', ...textStyles.caption }}>{locked ? 'Yopiq' : `${progress?.bestStars ?? 0} yulduz`}</Text>
            </View>
            <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: radii.pill, backgroundColor: palette.surfaceTint }}>
              <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{progress?.completedGames ?? 0} o'yin</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ marginTop: spacing.lg }}>
        <ProgressBar progress={cardProgress} color={theme.accent} label={progress?.completedLearn ? "Bajarildi" : "Tayyorlik"} />
      </View>
    </Pressable>
  );
}
