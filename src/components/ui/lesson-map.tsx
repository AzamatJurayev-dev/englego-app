import { getCategoryTheme, palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { AppIcon } from '@/src/components/ui/app-icon';
import { Lesson, LessonProgress } from '@/src/types/domain';
import { ArrowRight } from 'lucide-react-native';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';

export function LessonMap({
  lessons,
  progressMap,
  onSelect,
}: {
  lessons: Lesson[];
  progressMap: Record<string, LessonProgress>;
  onSelect: (lessonId: string) => void;
}) {
  const { width } = useWindowDimensions();
  const compact = width < 540;
  const railX = compact ? 24 : width * 0.5 - spacing.lg;

  return (
    <View style={{ gap: spacing.md, paddingVertical: spacing.xs, position: 'relative' }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: railX,
          width: 6,
          borderRadius: radii.pill,
          backgroundColor: 'rgba(159,191,210,0.34)',
        }}
      />
      {lessons.map((lesson, index) => {
        const progress = progressMap[lesson.id];
        const theme = getCategoryTheme(lesson.categoryId);
        const state = progress?.completedLearn ? 'done' : progress?.unlocked ? 'current' : 'locked';
        const alignLeft = compact ? false : index % 2 === 0;
        const cardTint = state === 'done' ? palette.surface : state === 'current' ? '#FBF6ED' : '#EFE6DA';
        const medalColor = state === 'locked' ? palette.disabled : state === 'done' ? theme.accent : theme.primary;
        const statusLabel = state === 'done' ? 'Bajarilgan' : state === 'current' ? 'Hozirgi bosqich' : "Yopiq bosqich";
        const footnote = state === 'done' ? 'Keyingi bosqichga tayyor' : state === 'current' ? "Davom etish mumkin" : 'Keyinroq ochiladi';
        const railColor = state === 'locked' ? 'rgba(199,192,181,0.45)' : state === 'done' ? `${theme.accent}AA` : `${theme.primary}88`;

        return (
          <View
            key={lesson.id}
            style={{
              minHeight: compact ? 260 : 286,
              justifyContent: 'center',
            }}>
            <View
              style={{
                position: 'absolute',
                top: compact ? 42 : '50%',
                left: railX - 9,
                width: 24,
                height: 24,
                marginTop: compact ? 0 : -12,
                borderRadius: 12,
                backgroundColor: medalColor,
                borderWidth: 4,
                borderColor: '#FFF8EF',
                zIndex: 3,
                shadowColor: medalColor,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: state === 'locked' ? 0 : 0.3,
                shadowRadius: 12,
                elevation: state === 'locked' ? 0 : 4,
              }}
            />
            <View
              style={{
                position: 'absolute',
                top: compact ? 53 : '50%',
                left: compact ? railX + 14 : alignLeft ? railX + 14 : undefined,
                right: compact ? 0 : alignLeft ? undefined : width - railX + 8,
                height: 4,
                marginTop: compact ? 0 : -2,
                borderRadius: radii.pill,
                backgroundColor: railColor,
              }}
            />
            <Pressable
              disabled={!progress?.unlocked}
              onPress={() => onSelect(lesson.id)}
              style={{
                width: compact ? undefined : '78%',
                borderRadius: 30,
                backgroundColor: cardTint,
                borderWidth: 1.5,
                borderColor: state === 'locked' ? '#D9CCBB' : theme.secondary,
                padding: spacing.lg,
                gap: spacing.sm,
                overflow: 'hidden',
                shadowColor: '#1B2430',
                shadowOffset: { width: 0, height: 14 },
                shadowOpacity: state === 'locked' ? 0.05 : 0.12,
                shadowRadius: 24,
                elevation: state === 'locked' ? 1 : 4,
                ...(compact ? { marginLeft: spacing.xl + 18 } : alignLeft ? {} : { marginLeft: 'auto' }),
                ...(compact ? { marginRight: 0 } : alignLeft ? { marginRight: 'auto' } : {}),
              }}>
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 112,
                  backgroundColor: state === 'locked' ? '#E6D9C8' : theme.secondary,
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 1,
                  backgroundColor: 'rgba(255,255,255,0.28)',
                }}
              />

              <View
                style={{
                  position: 'absolute',
                  top: spacing.sm,
                  right: spacing.md,
                  minWidth: 80,
                  height: 32,
                  paddingHorizontal: spacing.sm,
                  borderRadius: 16,
                  backgroundColor: state === 'locked' ? '#E2D8CA' : 'rgba(255,248,239,0.96)',
                  borderWidth: 1,
                  borderColor: state === 'locked' ? '#D8CCBC' : '#F3E4BE',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
              <Text style={{ color: state === 'locked' ? palette.textMuted : theme.accent, ...textStyles.caption }}>
                  {state === 'locked' ? 'Yopiq' : state === 'done' ? 'Tayyor' : 'Live'}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingTop: spacing.xl }}>
                <View
                  style={{
                    width: 74,
                    height: 74,
                    borderRadius: 24,
                    backgroundColor: 'rgba(255,252,247,0.86)',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.42)',
                  }}>
                  <AssetIllustration assetKey={lesson.thumbnailAsset} size={58} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: state === 'locked' ? palette.textMuted : theme.accent, ...textStyles.caption }}>BOSQICH {index + 1}</Text>
                  <Text style={{ color: palette.text, marginTop: 6, paddingRight: 36, ...textStyles.cardTitle }}>{lesson.title}</Text>
                  <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.bodySmall }}>{statusLabel}</Text>
                </View>
              </View>

              <View style={{ marginTop: spacing.xs, height: 10, borderRadius: radii.pill, backgroundColor: state === 'locked' ? '#EFE5D8' : theme.secondary, overflow: 'hidden' }}>
                <View
                  style={{
                    width: state === 'done' ? '100%' : state === 'current' ? '58%' : '16%',
                    height: '100%',
                    borderRadius: radii.pill,
                    backgroundColor: medalColor,
                  }}
                />
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <View
                    style={{
                      paddingHorizontal: spacing.sm,
                      paddingVertical: 6,
                      borderRadius: radii.pill,
                      backgroundColor: state === 'locked' ? '#E7DED1' : 'rgba(255,252,247,0.86)',
                    }}>
                    <Text style={{ color: state === 'locked' ? palette.textMuted : theme.accent, ...textStyles.caption }}>
                      {progress?.completedGames ?? 0} o'yin
                    </Text>
                  </View>
                  <Text style={{ color: palette.textMuted, ...textStyles.caption }}>{footnote}</Text>
                </View>
                {state === 'locked' ? (
                  <Text style={{ color: palette.textMuted, ...textStyles.caption }}>...</Text>
                ) : (
                  <AppIcon icon={ArrowRight} size={18} color={theme.accent} />
                )}
              </View>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
