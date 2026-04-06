import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { EmptyState } from '@/src/components/ui/empty-state';
import { MissionCard } from '@/src/components/ui/mission-card';
import { ProgressCard } from '@/src/components/ui/progress-card';
import { RewardBadge } from '@/src/components/ui/reward-badge';
import { RewardCollectionCard } from '@/src/components/ui/reward-collection-card';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { SectionHeader } from '@/src/components/ui/section-header';
import { StatCard } from '@/src/components/ui/stat-card';
import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View, useWindowDimensions } from 'react-native';

export function ProgressScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const stats = useAppStore((state) => state.stats);
  const achievements = useAppStore((state) => state.achievements);
  const weeklyMissions = useAppStore((state) => state.weeklyMissions);
  const stickerCollection = useAppStore((state) => state.stickerCollection);
  const reveal = useRef(new Animated.Value(0)).current;
  const unlockedAchievements = achievements.filter((achievement) => achievement.unlockedAt).length;
  const unlockedStickers = stickerCollection.filter((sticker) => sticker.unlocked).length;

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reveal]);

  return (
    <ScreenContainer accent={palette.lavender}>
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
        <AppHeader title="Yutuqlar va stickerlar" subtitle="Hammasi bitta premium progress sahifasida" />

        <View
          style={{
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: palette.ink,
            borderWidth: 1,
            borderColor: 'rgba(215,204,227,0.26)',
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
              backgroundColor: palette.lavender,
              opacity: 0.28,
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -30,
              left: -24,
              width: 126,
              height: 126,
              borderRadius: 32,
              transform: [{ rotate: '18deg' }],
              backgroundColor: 'rgba(217,178,111,0.16)',
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: palette.lavender, ...textStyles.caption }}>YUTUQLAR MARKAZI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Barcha yutuqlar bir joyda</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              Yulduzlar, missionlar, stickerlar va badge'lar premium ko'rinishda jamlandi.
            </Text>
            <View style={{ marginTop: spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
              <View style={{ paddingHorizontal: spacing.sm, paddingVertical: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)' }}>
                <Text style={{ color: '#FFFFFF', ...textStyles.caption }}>{unlockedAchievements} ta badge ochilgan</Text>
              </View>
              <View style={{ paddingHorizontal: spacing.sm, paddingVertical: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)' }}>
                <Text style={{ color: '#FFFFFF', ...textStyles.caption }}>{unlockedStickers} ta sticker topilgan</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <RewardBadge label="Yulduzlar" value={stats.totalStars} assetKey="reward_star" tint="#FFF8D7" />
          <RewardBadge label="Tangalar" value={stats.totalCoins} assetKey="reward_coin" tint="#E6FBF7" />
        </View>

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <StatCard label="Darslar" value={stats.totalLessonsCompleted} tint="#F7F0FF" assetKey="reward_badge" />
          <StatCard label="Ketma-ketlik" value={`${stats.streakDays} kun`} tint="#FFF2E8" assetKey="reward_star" />
        </View>

        <ProgressCard
          title="Faollik"
          subtitle="Mini-o'yinlar va darslar bo'yicha o'sish"
          progress={Math.min(stats.totalGamesCompleted * 10, 100)}
          footnote={`${stats.totalGamesCompleted} o'yin - ${stats.totalWordsLearned} so'z`}
          color={palette.primary}
        />

        <SectionHeader title="Haftalik missionlar" subtitle="Ustma-ust bajariladigan premium maqsadlar" />
        <View style={{ gap: spacing.md }}>
          {weeklyMissions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </View>

        <SectionHeader title="Sticker to'plami" subtitle="Topilgan sovrinlar shu yerda saqlanadi" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, justifyContent: 'space-between' }}>
          {stickerCollection.map((sticker) => (
            <RewardCollectionCard key={sticker.id} sticker={sticker} />
          ))}
        </View>

        <SectionHeader title="Nishonlar" subtitle="Ochilgan va hali yopiq badge'lar" />
        {achievements.length === 0 ? (
          <EmptyState title="Hali nishon yo'q" subtitle="Bir nechta dars va o'yindan keyin nishonlar ochiladi." />
        ) : (
          <View style={{ gap: spacing.md }}>
            {achievements.map((achievement, index) => (
              <AppCard key={achievement.id} color={index % 2 === 0 ? palette.surfaceSoft : palette.surface}>
                <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>BADGE HOLATI</Text>
                <Text style={{ color: palette.text, marginTop: 6, ...textStyles.cardTitle }}>{achievement.title}</Text>
                <Text style={{ marginTop: spacing.xs, color: palette.textSoft }}>{achievement.description}</Text>
                <View
                  style={{
                    marginTop: spacing.sm,
                    alignSelf: 'flex-start',
                    paddingHorizontal: spacing.sm,
                    paddingVertical: 6,
                    borderRadius: 999,
                    backgroundColor: achievement.unlockedAt ? 'rgba(46,139,87,0.14)' : '#EEE4D7',
                  }}>
                  <Text style={{ color: achievement.unlockedAt ? palette.success : palette.textSoft }}>
                    {achievement.unlockedAt ? 'Ochilgan' : 'Hali yopiq'}
                  </Text>
                </View>
              </AppCard>
            ))}
          </View>
        )}
      </Animated.View>
    </ScreenContainer>
  );
}
