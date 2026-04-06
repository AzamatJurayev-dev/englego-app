import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { BaseGameProps } from '@/src/components/game/game-types';
import { AppIcon } from '@/src/components/ui/app-icon';
import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { ComboBadge } from '@/src/components/ui/combo-badge';
import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { shuffleArray } from '@/src/utils/game';
import { CheckCheck } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export function WordBuilderGame({ items, showTranslation, onComplete, onComboChange }: BaseGameProps) {
  const questionItems = useMemo(() => items.slice(0, 4), [items]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongItemIds, setWrongItemIds] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const current = questionItems[index];
  const letters = useMemo(() => shuffleArray(current.englishWord.toUpperCase().split('')), [current]);

  const submit = () => {
    const builtWord = answer.join('');
    const isCorrect = builtWord === current.englishWord.toUpperCase();
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);
    const nextWrong = wrongCount + (isCorrect ? 0 : 1);

    if (index === questionItems.length - 1) {
      onComplete({
        correctCount: nextCorrect,
        wrongCount: nextWrong,
        score: Math.round((nextCorrect / questionItems.length) * 100),
        wrongItemIds: isCorrect ? wrongItemIds : [...wrongItemIds, current.id],
        maxCombo: Math.max(maxCombo, isCorrect ? combo + 1 : 0),
      });
      return;
    }

    setCorrectCount(nextCorrect);
    setWrongCount(nextWrong);
    setWrongItemIds((value) => (isCorrect ? value : [...value, current.id]));
    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);
    setMaxCombo((value) => Math.max(value, nextCombo));
    onComboChange?.(nextCombo);
    setIndex((value) => value + 1);
    setAnswer([]);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <AppCard color="#FFF0F3">
        <View style={{ alignItems: 'center', gap: spacing.md }}>
          <AssetIllustration assetKey={current.image} size={120} label={current.englishWord.slice(0, 2).toUpperCase()} />
          <Text style={{ color: palette.text, ...textStyles.sectionTitle }}>{showTranslation ? current.uzbekTranslation : "So'zni tering"}</Text>
          <ComboBadge combo={combo} />
        </View>
      </AppCard>

      <Pressable
        onPress={() => setAnswer([])}
        style={{
          minHeight: 88,
          borderWidth: 2,
          borderColor: palette.borderSoft,
          borderRadius: radii.xl,
          justifyContent: 'center',
          paddingHorizontal: spacing.lg,
          backgroundColor: palette.surface,
        }}>
        <Text style={{ color: palette.text, textAlign: 'center', ...textStyles.word }}>{answer.join('') || '_ '.repeat(current.englishWord.length)}</Text>
      </Pressable>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' }}>
        {letters.map((letter, letterIndex) => (
          <Pressable
            key={`${letter}-${letterIndex}`}
            onPress={() => setAnswer((value) => (value.length < current.englishWord.length ? [...value, letter] : value))}
            style={({ pressed }) => ({
              width: 60,
              height: 60,
              borderRadius: radii.lg,
              backgroundColor: '#FFF7E7',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1.5,
              borderColor: palette.borderSoft,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            })}>
            <Text style={{ color: palette.text, ...textStyles.sectionTitle }}>{letter}</Text>
          </Pressable>
        ))}
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <AppButton label="Tozalash" variant="ghost" onPress={() => setAnswer([])} style={{ flex: 1 }} />
        <AppButton
          label="Tekshirish"
          onPress={submit}
          disabled={answer.length !== current.englishWord.length}
          style={{ flex: 1 }}
          icon={<AppIcon icon={CheckCheck} size={16} color={palette.ink} />}
        />
      </View>
    </View>
  );
}
