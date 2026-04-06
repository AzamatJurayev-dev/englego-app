import { AppButton } from '@/src/components/ui/app-button';
import { AppHeader } from '@/src/components/ui/app-header';
import { EmptyState } from '@/src/components/ui/empty-state';
import { MascotBubble } from '@/src/components/ui/mascot-bubble';
import { MistakeReviewCard } from '@/src/components/ui/mistake-review-card';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { StatCard } from '@/src/components/ui/stat-card';
import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { getReviewLessonIdFromMistakes } from '@/src/utils/progression';
import { router } from 'expo-router';
import { Text, View, useWindowDimensions } from 'react-native';

export function ReviewScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const mistakes = useAppStore((state) => state.mistakeEntries);
  const totalMistakes = mistakes.reduce((sum, item) => sum + item.wrongCount, 0);

  return (
    <ScreenContainer accent={palette.blush}>
      <View style={{ paddingTop: spacing.lg, gap: spacing.lg }}>
        <AppHeader title="Qayta mashq" subtitle="Qiyin kartalarni qayta ushlab olamiz" />

        <View
          style={{
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: palette.ink,
            borderWidth: 1,
            borderColor: 'rgba(231,197,203,0.28)',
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
              backgroundColor: palette.blush,
              opacity: 0.28,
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
              transform: [{ rotate: '16deg' }],
              backgroundColor: 'rgba(217,178,111,0.14)',
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: palette.blush, ...textStyles.caption }}>MASHQ MARKAZI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Qiyin kartalarni sokin ritmda mustahkamlang</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              Eng ko'p xato qilingan kartalar yig'iladi va bitta tartibli review sessiyaga aylantiriladi.
            </Text>
          </View>
        </View>

        <MascotBubble message="Qiyin kartalarni qisqa siklda qayta ko'rish eslab qolishni ancha tezlashtiradi." />

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <StatCard label="So'zlar" value={mistakes.length} tint="#FFF4EC" assetKey="reward_badge" />
          <StatCard label="Xatolar" value={totalMistakes} tint="#FCEFF3" assetKey="reward_star" />
        </View>

        {mistakes.length === 0 ? (
          <EmptyState title="Xatolar topilmadi" subtitle="Hozircha hammasi yaxshi ketmoqda. Yangi o'yinlar o'ynab ko'ring." />
        ) : (
          <>
            <View
              style={{
                backgroundColor: palette.surface,
                borderRadius: 30,
                padding: spacing.lg,
                borderWidth: 1,
                borderColor: palette.border,
                shadowColor: '#1B2430',
                shadowOffset: { width: 0, height: 14 },
                shadowOpacity: 0.12,
                shadowRadius: 24,
                elevation: 4,
              }}>
              <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>REVIEW FOCUS</Text>
              <Text style={{ color: palette.text, marginTop: 6, ...textStyles.cardTitle }}>Bugungi qayta mashq tavsiyasi</Text>
              <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.bodySmall }}>
                Bir xil qiyin kartalarni qayta-qayta ko'rsatib, natijani tezroq tiklashga yordam beramiz.
              </Text>
            </View>
            <MistakeReviewCard
              mistakes={mistakes}
              onPress={() =>
                router.push({ pathname: `/game/${getReviewLessonIdFromMistakes(mistakes.map((item) => item.vocabularyId))}`, params: { gameType: 'mistake_review' } })
              }
            />
            <AppButton label="Bosh sahifaga qaytish" variant="ghost" onPress={() => router.replace('/home')} />
          </>
        )}
      </View>
    </ScreenContainer>
  );
}
