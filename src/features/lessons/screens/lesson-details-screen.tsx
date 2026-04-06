import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { HeroBanner } from '@/src/components/ui/hero-banner';
import { InfoCard } from '@/src/components/ui/info-card';
import { MascotBubble } from '@/src/components/ui/mascot-bubble';
import { RewardBadge } from '@/src/components/ui/reward-badge';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { SectionHeader } from '@/src/components/ui/section-header';
import { getCategoryTheme, palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { router, useLocalSearchParams } from 'expo-router';
import { Text, View, useWindowDimensions } from 'react-native';
import { getGameConfigs, getLessonById, getLessonsByCategory, getVocabularyForLesson } from '@/src/utils/content';
import { getDifficultyLabel } from '@/src/utils/progression';
import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

export function LessonDetailsScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const lesson = getLessonById(lessonId);
  const items = getVocabularyForLesson(lessonId);
  const progress = useAppStore((state) => state.lessonProgress[lessonId]);
  const reveal = useRef(new Animated.Value(0)).current;

  if (!lesson) {
    return null;
  }

  const theme = getCategoryTheme(lesson.categoryId);
  const isBossLesson = getLessonsByCategory(lesson.categoryId).slice(-1)[0]?.id === lesson.id;
  const sessionStatus = progress?.completedLearn
    ? { eyebrow: 'READY TO PLAY', title: "Dars o'rganilgan, endi mashqni kuchaytirish mumkin", subtitle: "Mini-o'yinlar orqali natijani mustahkamlash uchun yaxshi vaqt." }
    : { eyebrow: 'LEARN FIRST', title: "Avval kartalarni ko'rib chiqish tavsiya qilinadi", subtitle: "Shundan keyin mini-o'yinlar ancha oson va qiziqarli o'tadi." };

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 480,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reveal]);

  return (
    <ScreenContainer accent={theme.primary}>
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
        <AppHeader title={lesson.title} subtitle={lesson.subtitle} />

        <View
          style={{
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: palette.ink,
            borderWidth: 1,
            borderColor: 'rgba(217,178,111,0.26)',
            shadowColor: '#1B2430',
            shadowOffset: { width: 0, height: 18 },
            shadowOpacity: 0.16,
            shadowRadius: 28,
            elevation: 6,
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
              opacity: 0.24,
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -28,
              left: -22,
              width: 124,
              height: 124,
              borderRadius: 32,
              transform: [{ rotate: '18deg' }],
              backgroundColor: 'rgba(217,178,111,0.16)',
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: theme.accent, ...textStyles.caption }}>DARS MARKAZI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>{items.length} ta so'z bilan mashq</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              Avval o'rganing, keyin mashq qiling, so'ng mini-o'yin bilan mustahkamlang.
            </Text>
          </View>
        </View>

        <HeroBanner
          eyebrow={sessionStatus.eyebrow}
          title={`${items.length} ta so'z bilan mashq`}
          subtitle={sessionStatus.subtitle}
          assetKey={lesson.thumbnailAsset}
          accent={theme.primary}
        />

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <RewardBadge label="Yulduz" value={progress?.bestStars ?? 0} assetKey="reward_star" tint="#FFF8D7" />
          <RewardBadge label="Daraja" value={getDifficultyLabel(progress)} assetKey="reward_badge" tint="#F7F0FF" />
        </View>

        <AppCard color={palette.surface}>
          <Text style={{ color: theme.accent, ...textStyles.caption }}>DARS OQIMI</Text>
          <View style={{ marginTop: spacing.md, flexDirection: isCompact ? 'column' : 'row', gap: spacing.sm }}>
            {[
              { title: "1. O'rganish", subtitle: "Kartalarni ko'ring", action: () => router.push(`/learn/${lesson.id}`), label: 'Boshlash', tint: '#F6ECDE' },
              { title: '2. Mashq', subtitle: "Xatolarni ko'rib chiqing", action: () => router.push('/review'), label: 'Mashq', tint: '#EDF3F6' },
              { title: "3. O'yin", subtitle: "Bilimni sinang", action: () => router.push({ pathname: `/game/${lesson.id}`, params: { gameType: 'multiple_choice' } }), label: "O'ynash", tint: '#EEF5F0' },
            ].map((step) => (
              <View key={step.title} style={{ flex: 1, gap: spacing.sm }}>
                <View
                  style={{
                    flex: 1,
                    borderRadius: radii.lg,
                    backgroundColor: step.tint,
                    padding: spacing.md,
                    borderWidth: 1,
                    borderColor: palette.border,
                  }}>
                  <Text style={{ color: palette.text, ...textStyles.cardTitle }}>{step.title}</Text>
                  <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.caption }}>{step.subtitle}</Text>
                </View>
                <AppButton label={step.label} variant="soft" onPress={step.action} />
              </View>
            ))}
          </View>
        </AppCard>

        <MascotBubble message="Eng yaxshi tartib: avval o'rganish, keyin o'yin. Shunda natija ham yaxshiroq bo'ladi." />

        <InfoCard
          eyebrow="LESSON INSIGHT"
          title={sessionStatus.title}
          subtitle={`Bu darsda ${items.length} ta so'z bor. ${sessionStatus.subtitle}`}
          tint="#FFF8EA"
        />

        <SectionHeader title="Mini-o'yinlar" subtitle="Premium ko'rinishdagi mashqlar" />
        <View style={{ gap: spacing.md }}>
          {getGameConfigs(lesson.id).map((config, index) => (
            <AppCard key={config.id} color={index % 2 === 0 ? palette.surfaceSoft : palette.surface}>
              <Text style={{ color: theme.accent, ...textStyles.caption }}>O'YIN REJIMI</Text>
              <Text style={{ color: palette.text, marginTop: 6, ...textStyles.cardTitle }}>{config.title}</Text>
              <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.bodySmall }}>{config.description}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.md }}>
                <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{config.questionCount} savol</Text>
                <Text style={{ color: theme.accent, ...textStyles.caption }}>{config.rewardCoins} tanga</Text>
              </View>
              <AppButton
                label="O'ynash"
                variant="secondary"
                onPress={() => router.push({ pathname: `/game/${lesson.id}`, params: { gameType: config.gameType } })}
                style={{ marginTop: spacing.md }}
              />
            </AppCard>
          ))}
        </View>

        <InfoCard
          eyebrow="Kelajakdagi boyitish"
          title="Qisqa video darslar uchun joy tayyor"
          subtitle="Agar keyin video qo'shsak, uni local fayl sifatida ulash ma'qul. Bu usul appni tez va offline holatda ushlab turadi."
          tint="#EEF8FF"
        />

        {isBossLesson ? <AppButton label="Boss sinovini ochish" onPress={() => router.push({ pathname: `/game/${lesson.id}`, params: { gameType: 'boss_level' } })} /> : null}
      </Animated.View>
    </ScreenContainer>
  );
}
