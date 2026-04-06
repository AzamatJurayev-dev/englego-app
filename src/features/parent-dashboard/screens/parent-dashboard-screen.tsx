import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { ProgressCard } from '@/src/components/ui/progress-card';
import { RewardBadge } from '@/src/components/ui/reward-badge';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { SectionHeader } from '@/src/components/ui/section-header';
import { StatCard } from '@/src/components/ui/stat-card';
import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { Text, View, useWindowDimensions } from 'react-native';

export function ParentDashboardScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const dashboard = useAppStore((state) => state.parentDashboard);

  return (
    <ScreenContainer accent={palette.sky}>
      <View style={{ paddingTop: spacing.lg, gap: spacing.lg }}>
        <AppHeader title="Ota-ona paneli" subtitle="Bolaning o'rganish ko'rsatkichlari" />

        <View
          style={{
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: palette.ink,
            borderWidth: 1,
            borderColor: 'rgba(159,191,210,0.28)',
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
              backgroundColor: palette.sky,
              opacity: 0.24,
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: palette.accent, ...textStyles.caption }}>NAZORAT MARKAZI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Bolaning o'rganish ko'rsatkichlari</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              Darslar, sessiyalar, aniqlik va sust tomonlar bitta premium panelda jamlandi.
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <RewardBadge label="Jami yulduz" value={dashboard.totalStars} assetKey="reward_star" tint="#FFF8D7" />
          <RewardBadge label="Jami tanga" value={dashboard.totalCoins} assetKey="reward_coin" tint="#E6FBF7" />
        </View>

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <StatCard label="Darslar" value={dashboard.totalLessonsCompleted} tint="#F7F0FF" assetKey="reward_badge" />
          <StatCard label="Sessiyalar" value={dashboard.totalPlaySessions} tint="#EAF8FF" assetKey="category_school" />
        </View>

        <ProgressCard title="O'rtacha aniqlik" subtitle="To'g'ri javoblar sifati" progress={dashboard.averageAccuracy} footnote={`${dashboard.averageAccuracy}%`} color={palette.secondary} />

        <SectionHeader title="Kuchli va sust tomonlar" subtitle="Qayerda kuchli, qayerda ko'proq mashq kerak" />
        <View style={{ gap: spacing.md }}>
          <AppCard color={palette.surface}>
            <Text style={{ color: palette.text, ...textStyles.cardTitle }}>Kuchli bo'lim</Text>
            <Text style={{ color: palette.textSoft, marginTop: spacing.sm, ...textStyles.body }}>{dashboard.strongestCategory}</Text>
          </AppCard>
          <AppCard color={palette.surfaceSoft}>
            <Text style={{ color: palette.text, ...textStyles.cardTitle }}>Ko'proq mashq kerak</Text>
            <Text style={{ color: palette.textSoft, marginTop: spacing.sm, ...textStyles.body }}>{dashboard.weakestCategory}</Text>
          </AppCard>
        </View>

        <SectionHeader title="Ko'p xato qilingan so'zlar" subtitle="Eng ko'p adashilgan lug'at" />
        <AppCard color={palette.surface}>
          <Text style={{ color: palette.textSoft, ...textStyles.bodySmall }}>
            {dashboard.mostMissedWords.length > 0 ? dashboard.mostMissedWords.join(', ') : "Hozircha ko'p xato qilingan so'zlar yo'q"}
          </Text>
        </AppCard>

        <SectionHeader title="So'nggi faollik" subtitle="Yaqinda bajarilgan ishlar" />
        <View style={{ gap: spacing.md }}>
          {dashboard.recentActivity.length > 0 ? (
            dashboard.recentActivity.map((item) => (
              <AppCard key={item} color={palette.surface}>
                <Text style={{ color: palette.textSoft, ...textStyles.bodySmall }}>{item}</Text>
              </AppCard>
            ))
          ) : (
            <AppCard>
              <Text style={{ color: palette.textSoft, ...textStyles.bodySmall }}>So'nggi faoliyat hali yo'q</Text>
            </AppCard>
          )}
        </View>

        <AppCard color={palette.surfaceSoft}>
          <Text style={{ color: palette.text, ...textStyles.cardTitle }}>Streak xulosasi</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.sm, ...textStyles.body }}>{dashboard.streakSummary}</Text>
        </AppCard>
      </View>
    </ScreenContainer>
  );
}
