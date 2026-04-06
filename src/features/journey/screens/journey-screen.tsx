import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { AppIcon } from '@/src/components/ui/app-icon';
import { CategoryCard } from '@/src/components/ui/category-card';
import { LessonMap } from '@/src/components/ui/lesson-map';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { SectionHeader } from '@/src/components/ui/section-header';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { getCategories, getCategoryLessonCount, getLessonsByCategory } from '@/src/utils/content';
import { router } from 'expo-router';
import { ArrowRight, Compass, Sparkles, Star, Zap } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View, useWindowDimensions } from 'react-native';

export function JourneyScreen() {
  const { width } = useWindowDimensions();
  const useSingleColumnCategories = width < 900;
  const useStackedActions = width < 560;
  const useCompactFocus = width < 520;
  const reveal = useRef(new Animated.Value(0)).current;
  const lessonProgress = useAppStore((state) => state.lessonProgress);
  const weeklyMissions = useAppStore((state) => state.weeklyMissions);
  const categories = getCategories();
  const currentCategory = categories[0];
  const currentPathLessons = currentCategory ? getLessonsByCategory(currentCategory.id) : [];
  const firstUnlockedLesson = currentPathLessons.find((lesson) => lessonProgress[lesson.id]?.unlocked)?.id ?? currentPathLessons[0]?.id;
  const completedPathCount = currentPathLessons.filter((lesson) => lessonProgress[lesson.id]?.completedLearn).length;
  const currentMission = weeklyMissions[0];

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reveal]);

  return (
    <ScreenContainer accent={palette.sky}>
      <Animated.View
        style={{
          paddingTop: spacing.lg,
          gap: spacing.lg,
          opacity: reveal,
          transform: [
            {
              translateY: reveal.interpolate({
                inputRange: [0, 1],
                outputRange: [22, 0],
              }),
            },
          ],
        }}>
        <AppHeader title="Yo'l va bo'limlar" subtitle="Dars yo'li va category kirishlari shu yerda" />

        <View
          style={{
            borderRadius: 34,
            overflow: 'hidden',
            backgroundColor: palette.ink,
            borderWidth: 1,
            borderColor: 'rgba(217,178,111,0.28)',
            ...shadows.floating,
          }}>
          <View
            style={{
              position: 'absolute',
              top: -40,
              right: -28,
              width: 180,
              height: 180,
              borderRadius: 999,
              backgroundColor: palette.primary,
              opacity: 0.22,
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -34,
              left: -18,
              width: 132,
              height: 132,
              borderRadius: 34,
              backgroundColor: palette.sky,
              opacity: 0.18,
              transform: [{ rotate: '14deg' }],
            }}
          />
          <View style={{ padding: spacing.xl, gap: spacing.lg }}>
            <View style={{ flexDirection: useCompactFocus ? 'column' : 'row', alignItems: useCompactFocus ? 'flex-start' : 'center', gap: spacing.lg }}>
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    alignSelf: 'flex-start',
                    paddingHorizontal: spacing.sm,
                    paddingVertical: 6,
                    borderRadius: radii.pill,
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    borderWidth: 1,
                    borderColor: 'rgba(217,178,111,0.24)',
                  }}>
                  <Text style={{ color: palette.accent, ...textStyles.caption }}>JOURNEY DECK</Text>
                </View>
                <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Bosqichlar, ritm va bo'limlar bir joyda</Text>
                <Text style={{ color: 'rgba(255,255,255,0.72)', marginTop: spacing.sm, ...textStyles.body }}>
                  Bu yer home'dan ajratilgan asosiy learning oqimi. Qaysi bosqich ochiq, nimalar tugagan va keyin qayerga o'tish shu yerdan ko'rinadi.
                </Text>
              </View>
              <AssetIllustration assetKey={currentCategory?.coverAsset ?? 'category_alphabet'} size={92} />
            </View>

            <View style={{ flexDirection: useCompactFocus ? 'column' : 'row', gap: spacing.md }}>
              <View
                style={{
                  flex: 1,
                  borderRadius: radii.xl,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.12)',
                  padding: spacing.md,
                }}>
                <Text style={{ color: palette.accent, ...textStyles.caption }}>PATH PROGRESS</Text>
                <Text style={{ color: '#FFFFFF', marginTop: 4, ...textStyles.sectionTitle }}>
                  {completedPathCount}/{currentPathLessons.length} bosqich yakunlangan
                </Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 4, ...textStyles.bodySmall }}>Hozirgi bo'lim bo'yicha umumiy yurish shu yerda ko'rinadi.</Text>
              </View>
              <View
                style={{
                  flex: 1,
                  borderRadius: radii.xl,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.12)',
                  padding: spacing.md,
                }}>
                <Text style={{ color: palette.accent, ...textStyles.caption }}>CURRENT CATEGORY</Text>
                <Text style={{ color: '#FFFFFF', marginTop: 4, ...textStyles.sectionTitle }}>{currentCategory?.title ?? "Bo'lim tanlanmagan"}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 4, ...textStyles.bodySmall }}>
                  {currentCategory?.subtitle ?? "Keyingi category shu yerda aks etadi."}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: useStackedActions ? 'column' : 'row', gap: spacing.md }}>
              <AppButton
                label="Ochilgan darsni davom ettirish"
                onPress={() => firstUnlockedLesson && router.push(`/lesson/${firstUnlockedLesson}`)}
                fullWidth={useStackedActions}
                style={!useStackedActions ? { flex: 1 } : undefined}
                icon={<AppIcon icon={ArrowRight} size={16} color={palette.ink} />}
              />
              <AppButton
                label="Review"
                variant="ghost"
                onPress={() => router.push('/review')}
                fullWidth={useStackedActions}
                style={!useStackedActions ? { flex: 1 } : undefined}
                icon={<AppIcon icon={Sparkles} size={16} color={palette.text} />}
              />
            </View>
          </View>
        </View>

        <SectionHeader title="Hozirgi yo'l" subtitle="Ketma-ket dars bosqichlari" />
        <LessonMap lessons={currentPathLessons} progressMap={lessonProgress} onSelect={(lessonId) => router.push(`/lesson/${lessonId}`)} />

        <SectionHeader title="Haftalik fokus" subtitle="Yo'l bo'yicha hozirgi markaziy vazifa" />
        <AppCard color={palette.surfaceSoft}>
          <View style={{ flexDirection: useCompactFocus ? 'column' : 'row', alignItems: useCompactFocus ? 'flex-start' : 'center', gap: spacing.md }}>
            <View
              style={{
                width: 46,
                height: 46,
                borderRadius: 16,
                backgroundColor: palette.surfaceTint,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppIcon icon={Compass} size={20} color={palette.primaryDark} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>WEEKLY FOCUS</Text>
              <Text style={{ color: palette.text, marginTop: 4, ...textStyles.cardTitle }}>{currentMission?.title ?? "Yangi yo'nalish tayyor"}</Text>
              <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>
                {currentMission?.subtitle ?? "Yo'l bo'yicha keyingi qadamlarga shu yerdan o'tiladi."}
              </Text>
            </View>
          </View>
          <View style={{ marginTop: spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.xs,
                paddingHorizontal: spacing.sm,
                paddingVertical: 8,
                borderRadius: radii.pill,
                backgroundColor: palette.surface,
              }}>
              <AppIcon icon={Zap} size={14} color={palette.primaryDark} />
              <Text style={{ color: palette.text, ...textStyles.caption }}>{currentMission?.progress ?? 0}/{currentMission?.target ?? 1}</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.xs,
                paddingHorizontal: spacing.sm,
                paddingVertical: 8,
                borderRadius: radii.pill,
                backgroundColor: palette.surface,
              }}>
              <AppIcon icon={Star} size={14} color={palette.secondary} />
              <Text style={{ color: palette.text, ...textStyles.caption }}>{currentMission?.completed ? 'Yakunlangan' : 'Jarayonda'}</Text>
            </View>
          </View>
        </AppCard>

        <SectionHeader title="Bo'limlar" subtitle="Category kartalari alohida va toza oqimda" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg, justifyContent: useSingleColumnCategories ? 'center' : 'space-between' }}>
          {categories.map((category) => {
            const categoryLessons = getLessonsByCategory(category.id);
            const completedCount = categoryLessons.filter((lesson) => lessonProgress[lesson.id]?.completedLearn).length;

            return (
              <CategoryCard
                key={category.id}
                category={category}
                lessonCount={getCategoryLessonCount(category.id)}
                completedCount={completedCount}
                fullWidth={useSingleColumnCategories}
                onPress={() => router.push(`/category/${category.id}`)}
              />
            );
          })}
        </View>
      </Animated.View>
    </ScreenContainer>
  );
}
