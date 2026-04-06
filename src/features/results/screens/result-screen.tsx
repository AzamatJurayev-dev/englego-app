import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppIcon } from '@/src/components/ui/app-icon';
import { EmptyState } from '@/src/components/ui/empty-state';
import { ResultBanner } from '@/src/components/ui/result-banner';
import { RewardBadge } from '@/src/components/ui/reward-badge';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { StatCard } from '@/src/components/ui/stat-card';
import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { router } from 'expo-router';
import { ArrowRight, Home, RotateCcw, Sparkles, Zap } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View, useWindowDimensions } from 'react-native';

export function ResultScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const result = useAppStore((state) => state.lastSessionResult);
  const reveal = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reveal]);

  if (!result) {
    return (
      <ScreenContainer>
        <EmptyState title="Natija topilmadi" subtitle="Avval biror mini-o'yin o'ynab ko'ring." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer accent={palette.accent}>
      <Animated.View
        style={{
          paddingTop: spacing.lg,
          gap: spacing.lg,
          opacity: reveal,
          transform: [
            {
              translateY: reveal.interpolate({
                inputRange: [0, 1],
                outputRange: [24, 0],
              }),
            },
          ],
        }}>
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
              backgroundColor: palette.accent,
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
              backgroundColor: 'rgba(255,255,255,0.08)',
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>NATIJA BOSQICHI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>{result.feedbackMessage}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              O'yin tugadi. Natijangiz saqlandi va keyingi mashq uchun premium tavsiyalar tayyor.
            </Text>
          </View>
        </View>

        <ResultBanner title={result.feedbackMessage} subtitle={`Hisob: ${result.score}% - Combo: ${result.maxCombo ?? 0}x`} />

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <RewardBadge label="Yulduzlar" value={result.stars} assetKey="reward_star" tint="#FFF8D7" />
          <RewardBadge label="Tangalar" value={result.coins} assetKey="reward_coin" tint="#E6FBF7" />
        </View>

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <StatCard label="To'g'ri" value={result.correctCount} tint="#E6F9EE" assetKey="reward_badge" />
          <StatCard label="Noto'g'ri" value={result.wrongCount} tint="#FFEAEA" assetKey="reward_badge" />
        </View>

        <AppCard color={palette.surface}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>SESSION INSIGHT</Text>
          <Text style={{ color: palette.text, marginTop: 6, ...textStyles.cardTitle }}>Sessiya yakuni va keyingi yo'nalish</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.sm, ...textStyles.bodySmall }}>
            {result.score >= 80
              ? "Natija kuchli. Endi dars oqimiga qaytib keyingi bosqichni ochish tavsiya qilinadi."
              : "Yana bitta qisqa urinish yoki review sessiya natijani tezroq yaxshilaydi."}
          </Text>
          <View style={{ marginTop: spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.sm, paddingVertical: 8, borderRadius: 999, backgroundColor: palette.surfaceSoft }}>
              <AppIcon icon={Sparkles} size={14} color={palette.primaryDark} />
              <Text style={{ color: palette.text, ...textStyles.caption }}>{result.stars >= 2 ? 'Strong finish' : 'Warm-up run'}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.sm, paddingVertical: 8, borderRadius: 999, backgroundColor: palette.surfaceSoft }}>
              <AppIcon icon={Zap} size={14} color={palette.secondary} />
              <Text style={{ color: palette.text, ...textStyles.caption }}>{result.correctCount} ta to'g'ri javob</Text>
            </View>
          </View>
        </AppCard>

        <View style={{ gap: spacing.md }}>
          <AppButton
            label="Qayta urinish"
            onPress={() => router.replace({ pathname: `/game/${result.lessonId}`, params: { gameType: result.gameType } })}
            icon={<AppIcon icon={RotateCcw} size={16} color={palette.ink} />}
          />
          <AppButton
            label="Davom etish"
            variant="secondary"
            onPress={() => router.replace(`/lesson/${result.lessonId}`)}
            icon={<AppIcon icon={ArrowRight} size={16} color="#FFFFFF" />}
          />
          <AppButton label="Bosh sahifa" variant="ghost" onPress={() => router.replace('/home')} icon={<AppIcon icon={Home} size={16} color={palette.text} />} />
        </View>
      </Animated.View>
    </ScreenContainer>
  );
}
