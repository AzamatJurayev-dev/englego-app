import { BaseGameProps } from '@/src/components/game/game-types';
import { AppCard } from '@/src/components/ui/app-card';
import { ComboBadge } from '@/src/components/ui/combo-badge';
import { QuizOptionCard } from '@/src/components/ui/quiz-option-card';
import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { shuffleArray } from '@/src/utils/game';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

export function MatchPairsGame({ items, showTranslation, onComplete, onComboChange }: BaseGameProps) {
  const questionItems = useMemo(() => items.slice(0, 4), [items]);
  const wordOptions = useMemo(() => shuffleArray(questionItems), [questionItems]);
  const [selectedImageId, setSelectedImageId] = useState<string>();
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongItemIds, setWrongItemIds] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  const completeIfNeeded = (nextMatched: string[], nextWrong: number, nextWrongItems: string[], nextMaxCombo: number) => {
    if (nextMatched.length === questionItems.length) {
      const correctCount = nextMatched.length;
      const rawScore = Math.round((correctCount / (correctCount + nextWrong)) * 100);
      onComplete({ correctCount, wrongCount: nextWrong, score: Number.isNaN(rawScore) ? 100 : rawScore, wrongItemIds: nextWrongItems, maxCombo: nextMaxCombo });
    }
  };

  const handleWordPick = (wordId: string) => {
    if (!selectedImageId || matchedIds.includes(wordId)) {
      return;
    }

    if (selectedImageId === wordId) {
      const nextMatched = [...matchedIds, wordId];
      const nextCombo = combo + 1;
      const nextMaxCombo = Math.max(maxCombo, nextCombo);
      setMatchedIds(nextMatched);
      setSelectedImageId(undefined);
      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      onComboChange?.(nextCombo);
      completeIfNeeded(nextMatched, wrongCount, wrongItemIds, nextMaxCombo);
      return;
    }

    const nextWrong = wrongCount + 1;
    const nextWrongItems = [...wrongItemIds, selectedImageId];
    setWrongCount(nextWrong);
    setWrongItemIds(nextWrongItems);
    setCombo(0);
    onComboChange?.(0);
    setSelectedImageId(undefined);
    completeIfNeeded(matchedIds, nextWrong, nextWrongItems, maxCombo);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <AppCard color="#F8FCFF">
        <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>JUFTLIK REJIMI</Text>
        <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.sectionTitle }}>Juftini top</Text>
        <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>
          Avval rasmni tanlang, keyin unga mos {showTranslation ? "so'z juftini" : "inglizcha so'zni"} bosing.
        </Text>
        <View style={{ marginTop: spacing.sm }}>
          <ComboBadge combo={combo} />
        </View>
      </AppCard>

      <View style={{ gap: spacing.md }}>
        {questionItems.map((item) => (
          <QuizOptionCard
            key={`image-${item.id}`}
            label={matchedIds.includes(item.id) ? 'Topildi' : item.uzbekTranslation}
            imageKey={item.image}
            selected={selectedImageId === item.id}
            correct={matchedIds.includes(item.id)}
            disabled={matchedIds.includes(item.id)}
            onPress={() => setSelectedImageId(item.id)}
          />
        ))}
      </View>

      <View style={{ gap: spacing.md }}>
        {wordOptions.map((item) => (
          <QuizOptionCard
            key={`word-${item.id}`}
            label={showTranslation ? `${item.englishWord} - ${item.uzbekTranslation}` : item.englishWord}
            correct={matchedIds.includes(item.id)}
            wrong={Boolean(selectedImageId) && selectedImageId !== item.id && false}
            disabled={matchedIds.includes(item.id)}
            onPress={() => handleWordPick(item.id)}
          />
        ))}
      </View>
    </View>
  );
}
