import { BaseGameProps } from '@/src/components/game/game-types';
import { AppCard } from '@/src/components/ui/app-card';
import { ComboBadge } from '@/src/components/ui/combo-badge';
import { QuizOptionCard } from '@/src/components/ui/quiz-option-card';
import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { shuffleArray } from '@/src/utils/game';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

export function MultipleChoiceGame({ items, showTranslation, onComplete, onComboChange }: BaseGameProps) {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [selectedId, setSelectedId] = useState<string>();
  const [wrongItemIds, setWrongItemIds] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const current = items[index];

  const options = useMemo(() => {
    const distractors = shuffleArray(items.filter((item) => item.id !== current.id)).slice(0, 3);
    return shuffleArray([current, ...distractors]);
  }, [current, items]);

  const advance = (nextCorrect: number, nextWrong: number, nextWrongItems: string[], nextCombo: number, nextMaxCombo: number) => {
    if (index === items.length - 1) {
      onComplete({
        correctCount: nextCorrect,
        wrongCount: nextWrong,
        score: Math.round((nextCorrect / items.length) * 100),
        wrongItemIds: nextWrongItems,
        maxCombo: nextMaxCombo,
      });
      return;
    }

    setCorrectCount(nextCorrect);
    setWrongCount(nextWrong);
    setWrongItemIds(nextWrongItems);
    setCombo(nextCombo);
    setMaxCombo(nextMaxCombo);
    setSelectedId(undefined);
    setIndex((value) => value + 1);
  };

  const handleSelect = (selected: string) => {
    setSelectedId(selected);
    const isCorrect = selected === current.id;
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);
    const nextWrong = wrongCount + (isCorrect ? 0 : 1);
    const nextWrongItems = isCorrect ? wrongItemIds : [...wrongItemIds, current.id];
    const nextCombo = isCorrect ? combo + 1 : 0;
    const nextMaxCombo = Math.max(maxCombo, nextCombo);
    onComboChange?.(nextCombo);
    setTimeout(() => advance(nextCorrect, nextWrong, nextWrongItems, nextCombo, nextMaxCombo), 280);
  };

  return (
    <View style={{ gap: spacing.md }}>
      <AppCard color="#FFFDF8">
        <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>SAVOL KARTASI</Text>
        <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.sectionTitle }}>
          {showTranslation ? `${current.uzbekTranslation} uchun to'g'ri so'zni tanlang` : "To'g'ri inglizcha so'zni tanlang"}
        </Text>
        <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>
          Variantlardan bittasi to'g'ri. Combo saqlash uchun diqqat bilan tanlang.
        </Text>
        <View style={{ marginTop: spacing.sm }}>
          <ComboBadge combo={combo} />
        </View>
      </AppCard>
      {options.map((option) => (
        <QuizOptionCard
          key={option.id}
          label={showTranslation ? `${option.englishWord} - ${option.uzbekTranslation}` : option.englishWord}
          imageKey={option.image}
          selected={selectedId === option.id}
          correct={selectedId === option.id && option.id === current.id}
          wrong={selectedId === option.id && option.id !== current.id}
          disabled={Boolean(selectedId)}
          onPress={() => handleSelect(option.id)}
        />
      ))}
    </View>
  );
}
