import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { AppIcon } from '@/src/components/ui/app-icon';
import { HeroBanner } from '@/src/components/ui/hero-banner';
import { LessonMap } from '@/src/components/ui/lesson-map';
import { RewardBadge } from '@/src/components/ui/reward-badge';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { SectionHeader } from '@/src/components/ui/section-header';
import { getCategoryTheme, palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { router, useLocalSearchParams } from 'expo-router';
import { Crown } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { getCategoryById, getLessonsByCategory } from '@/src/utils/content';

export function CategoryDetailsScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const category = getCategoryById(categoryId);
  const lessons = getLessonsByCategory(categoryId);
  const lessonProgress = useAppStore((state) => state.lessonProgress);

  if (!category) {
    return null;
  }

  const theme = getCategoryTheme(category.id);
  const completedCount = lessons.filter((lesson) => lessonProgress[lesson.id]?.completedLearn).length;
  const allComplete = completedCount === lessons.length;

  return (
    <ScreenContainer accent={theme.primary}>
      <View style={{ paddingTop: spacing.lg, gap: spacing.lg }}>
        <AppHeader title={category.title} subtitle={category.subtitle} />

        <View
          style={{
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: theme.secondary,
          }}>
          <View
            style={{
              position: 'absolute',
              top: -34,
              right: -20,
              width: 150,
              height: 150,
              borderRadius: 999,
              backgroundColor: theme.primary,
              opacity: 0.18,
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: theme.accent, ...textStyles.caption }}>BO'LIM SAYOHATI</Text>
            <Text style={{ color: palette.text, marginTop: spacing.sm, ...textStyles.hero }}>
              {completedCount}/{lessons.length} bosqich tugadi
            </Text>
            <Text style={{ color: palette.textSoft, marginTop: spacing.sm, ...textStyles.body }}>
              Yo'l xaritasi bo'ylab harakatlaning va oxirida boss sinovga yetib boring.
            </Text>
          </View>
        </View>

        <HeroBanner
          eyebrow="Bo'lim sarguzashti"
          title={`${completedCount}/${lessons.length} bosqich tugadi`}
          subtitle="Yo'l xaritasi bo'ylab harakatlanib, oxirida boss sinovga yetib boring."
          assetKey={category.coverAsset}
          accent={theme.primary}
        />

        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <RewardBadge label="Bosqichlar" value={lessons.length} assetKey={category.coverAsset} tint={theme.secondary} />
          <RewardBadge label="Tugagan" value={completedCount} assetKey="reward_star" tint="#FFF8D7" />
        </View>

        <AppCard color="#FFFDF8">
          <Text style={{ color: theme.accent, ...textStyles.caption }}>BOSS STATUS</Text>
          <Text style={{ color: palette.text, marginTop: 6, ...textStyles.cardTitle }}>Boss sinov holati</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>
            {allComplete ? "Hammasi tayyor. Endi kategoriya bo'yicha boss challenge'ga o'tish mumkin." : "Boss sinovni ochish uchun barcha darslarni tugatish kerak."}
          </Text>
        </AppCard>

        <SectionHeader title="Bosqichlar xaritasi" subtitle="Premium timeline ko'rinishida barcha darslar" />
        <LessonMap lessons={lessons} progressMap={lessonProgress} onSelect={(lessonId) => router.push(`/lesson/${lessonId}`)} />

        <AppButton
          label="Kategoriya boss sinovi"
          variant="secondary"
          onPress={() => router.push({ pathname: `/game/${lessons[lessons.length - 1].id}`, params: { gameType: 'boss_level' } })}
          disabled={!allComplete}
          icon={<AppIcon icon={Crown} size={16} color="#FFFFFF" />}
        />
      </View>
    </ScreenContainer>
  );
}
