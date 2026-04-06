import { getCategoryTheme, palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { BaseGameProps, GameCompletePayload } from '@/src/components/game/game-types';
import { DragMatchGame } from '@/src/components/game/drag-match-game';
import { MatchPairsGame } from '@/src/components/game/match-pairs-game';
import { MultipleChoiceGame } from '@/src/components/game/multiple-choice-game';
import { WordBuilderGame } from '@/src/components/game/word-builder-game';
import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { ComboBadge } from '@/src/components/ui/combo-badge';
import { InfoCard } from '@/src/components/ui/info-card';
import { MascotBubble } from '@/src/components/ui/mascot-bubble';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { StatCard } from '@/src/components/ui/stat-card';
import { useAppStore } from '@/src/stores/app-store';
import { GameType, VocabularyItem } from '@/src/types/domain';
import { calculateStars, getFriendlyFeedback, shuffleArray } from '@/src/utils/game';
import { getGameConfigs, getLessonById, getVocabularyById, getVocabularyForCategory, getVocabularyForLesson } from '@/src/utils/content';
import { getReviewLessonIdFromMistakes } from '@/src/utils/progression';
import { router, useLocalSearchParams } from 'expo-router';
import { ReactElement, useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';

const renderers: Record<GameType, (props: BaseGameProps) => ReactElement> = {
  multiple_choice: (props) => <MultipleChoiceGame {...props} />,
  match_pairs: (props) => <MatchPairsGame {...props} />,
  word_builder: (props) => <WordBuilderGame {...props} />,
  drag_match: (props) => <DragMatchGame {...props} />,
  boss_level: (props) => <MultipleChoiceGame {...props} />,
  mistake_review: (props) => <MultipleChoiceGame {...props} />,
  memory_cards: (props) => <MultipleChoiceGame {...props} />,
  listen_and_choose: (props) => <MultipleChoiceGame {...props} />,
};

function pickItems(gameType: GameType, lessonId: string, questionCount: number, mistakeIds: string[]): VocabularyItem[] {
  if (gameType === 'boss_level') {
    const lesson = getLessonById(lessonId);
    return shuffleArray(getVocabularyForCategory(lesson?.categoryId ?? 'alphabet')).slice(0, Math.max(questionCount, 6));
  }

  if (gameType === 'mistake_review') {
    const fromMistakes = mistakeIds.map((id) => getVocabularyById(id)).filter(Boolean) as VocabularyItem[];
    return shuffleArray(fromMistakes).slice(0, Math.max(4, Math.min(fromMistakes.length, questionCount)));
  }

  return getVocabularyForLesson(lessonId).slice(0, questionCount);
}

export function GameScreen() {
  const { lessonId: rawLessonId, gameType = 'multiple_choice' } = useLocalSearchParams<{ lessonId: string; gameType?: GameType }>();
  const lessonId = rawLessonId || getReviewLessonIdFromMistakes(useAppStore.getState().mistakeEntries.map((item) => item.vocabularyId));
  const lesson = getLessonById(lessonId);
  const settings = useAppStore((state) => state.settings);
  const completeGameSession = useAppStore((state) => state.completeGameSession);
  const mistakeEntries = useAppStore((state) => state.mistakeEntries);
  const currentCombo = useAppStore((state) => state.currentCombo);
  const updateCurrentCombo = useAppStore((state) => state.updateCurrentCombo);
  const reveal = useRef(new Animated.Value(0)).current;
  const config =
    getGameConfigs(lessonId).find((item) => item.gameType === gameType) ??
    ({
      id: `${lessonId}_${gameType}`,
      lessonId,
      gameType,
      title: gameType === 'boss_level' ? 'Boss sinov' : 'Qayta mashq',
      description: gameType === 'boss_level' ? "Bo'lim bo'yicha aralash katta topshiriq" : 'Oldingi xatolarni takrorlang',
      questionCount: 5,
      rewardCoins: gameType === 'boss_level' ? 18 : 10,
      hintMode: 'reduced',
    } as const);

  if (!lesson || !config) {
    return null;
  }

  const theme = getCategoryTheme(lesson.categoryId);
  const items = pickItems(gameType, lessonId, config.questionCount, mistakeEntries.map((item) => item.vocabularyId));
  const Renderer = renderers[config.gameType];
  const modeInsight =
    gameType === 'boss_level'
      ? {
          eyebrow: 'HIGH FOCUS MODE',
          title: 'Bu katta bosqich sinovi',
          subtitle: "Savollar aralash keladi. Tezlikdan ko'ra aniqlik muhimroq.",
        }
      : gameType === 'mistake_review'
        ? {
            eyebrow: 'RECOVERY MODE',
            title: "Qiyin kartalar qayta ushlanmoqda",
            subtitle: "Oldingi xatolar shu sessiyada yig'ilib, natijani tezroq tiklashga xizmat qiladi.",
          }
        : {
            eyebrow: 'FLOW MODE',
            title: "To'g'ri ritm bilan combo yig'ing",
            subtitle: "Ketma-ket to'g'ri javoblar ko'proq tanga va kuchliroq sessiya hissi beradi.",
          };

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 480,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reveal]);

  const onComplete = async (payload: GameCompletePayload) => {
    const stars = calculateStars(payload.score);
    await completeGameSession({
      id: `${Date.now()}_${lesson.id}_${gameType}`,
      lessonId: lesson.id,
      categoryId: lesson.categoryId,
      gameType: config.gameType,
      score: payload.score,
      stars,
      coins: stars * config.rewardCoins + Math.max((payload.maxCombo ?? 0) - 2, 0),
      correctCount: payload.correctCount,
      wrongCount: payload.wrongCount,
      playedAt: new Date().toISOString(),
      feedbackMessage: getFriendlyFeedback(payload.score),
      maxCombo: payload.maxCombo,
      wrongItemIds: payload.wrongItemIds,
    });
    router.replace('/results');
  };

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
        <AppHeader title={config.title} subtitle={lesson.title} />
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
            <Text style={{ color: theme.accent, ...textStyles.caption }}>O'YIN BOSQICHI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>{config.title}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              {gameType === 'boss_level'
                ? "Bu katta sinov. Har bir javob muhim, shoshilmasdan o'ynang."
                : "Premium o'yin maydonida combo yig'ib, ko'proq mukofot oling."}
            </Text>
          </View>
        </View>
        <MascotBubble
          message={
            gameType === 'boss_level'
              ? "Bu katta sinov! Avval yaxshilab o'ylab, keyin javob bering."
              : currentCombo >= 3
                ? `${currentCombo} ta ketma-ket to'g'ri! Davom eting!`
                : "Ajoyib! Har bir savol sizni yangi sovrinlarga yaqinlashtiradi."
          }
        />
        <InfoCard
          eyebrow={modeInsight.eyebrow}
          title={modeInsight.title}
          subtitle={modeInsight.subtitle}
          tint="#EEF8FF"
        />
        <AppCard color={palette.surface}>
          <Text style={{ color: theme.accent, ...textStyles.caption }}>SESSION DECK</Text>
          <Text style={{ color: palette.text, ...textStyles.sectionTitle }}>{config.description}</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>Diqqat bilan tanlang va combo yig'ishga harakat qiling.</Text>
          <View style={{ marginTop: spacing.lg }}>
            <ProgressBar progress={100} label={`${lesson.title} uchun mini-o'yin`} color={theme.accent} />
          </View>
          <View style={{ marginTop: spacing.md }}>
            <ComboBadge combo={currentCombo} />
          </View>
          <View style={{ marginTop: spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            <View style={{ paddingHorizontal: spacing.sm, paddingVertical: 8, borderRadius: 999, backgroundColor: palette.surfaceSoft }}>
              <Text style={{ color: palette.text, ...textStyles.caption }}>{config.questionCount} savol</Text>
            </View>
            <View style={{ paddingHorizontal: spacing.sm, paddingVertical: 8, borderRadius: 999, backgroundColor: palette.surfaceSoft }}>
              <Text style={{ color: palette.text, ...textStyles.caption }}>{config.rewardCoins} tanga bazasi</Text>
            </View>
          </View>
        </AppCard>
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <StatCard label="Savollar" value={items.length} tint={theme.secondary} assetKey={lesson.thumbnailAsset} />
          <StatCard label="Mukofot" value={`${config.rewardCoins} tanga`} tint="#FFF7D8" assetKey="reward_coin" />
        </View>
        <Renderer items={items} showTranslation={settings.translationMode !== 'hidden'} onComplete={onComplete} onComboChange={updateCurrentCombo} />
      </Animated.View>
    </ScreenContainer>
  );
}
