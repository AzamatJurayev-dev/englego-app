import { getCategoryTheme, palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { AudioButton } from '@/src/components/ui/audio-button';
import { Flashcard } from '@/src/components/ui/flashcard';
import { InfoCard } from '@/src/components/ui/info-card';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { useAppStore } from '@/src/stores/app-store';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { getLessonById, getVocabularyForLesson } from '@/src/utils/content';

export function LearnScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = getLessonById(lessonId);
  const items = useMemo(() => getVocabularyForLesson(lessonId), [lessonId]);
  const [index, setIndex] = useState(0);
  const settings = useAppStore((state) => state.settings);
  const markLessonLearnComplete = useAppStore((state) => state.markLessonLearnComplete);

  if (!lesson || items.length === 0) {
    return null;
  }

  const item = items[index];
  const atLast = index === items.length - 1;
  const theme = getCategoryTheme(lesson.categoryId);

  const finish = async () => {
    await markLessonLearnComplete(lessonId);
    router.replace(`/lesson/${lessonId}`);
  };

  return (
    <ScreenContainer accent={theme.primary}>
      <View style={{ paddingTop: spacing.lg, gap: spacing.lg }}>
        <AppHeader title={lesson.title} subtitle="Kartalarni tomosha qiling" />
        <AppCard color={palette.surface}>
          <Text style={{ color: theme.accent, ...textStyles.caption }}>O'RGANISH REJIMI</Text>
          <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.sectionTitle }}>Kartalarni tinglab va ko'rib yodlang</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>
            Har bir karta uchun talaffuzni eshiting, so'ng keyingi bosqichga o'ting.
          </Text>
        </AppCard>
        <AppCard color="#FFF8EA">
          <ProgressBar progress={((index + 1) / items.length) * 100} label={`${index + 1}/${items.length} karta`} color={theme.accent} />
        </AppCard>
        <InfoCard
          eyebrow="Qanday o'rganiladi?"
          title="Avval rasmga qarang, keyin inglizcha so'zni ayting"
          subtitle="Tarjima yordamchi sifatida ko'rsatiladi. Keyingi bosqichlarda esa hintlar asta-sekin kamayadi."
          tint="#FFF8EA"
        />
        <Flashcard item={item} showTranslation={settings.translationMode !== 'hidden'} soundEnabled={settings.soundEnabled} />
        <AudioButton speechId={item.id} text={item.englishWord} soundEnabled={settings.soundEnabled} word={item.englishWord} />
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <AppButton label="Oldingi" variant="ghost" onPress={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0} style={{ flex: 1 }} />
          <AppButton label={atLast ? 'Tugatish' : 'Keyingi'} onPress={atLast ? finish : () => setIndex((value) => value + 1)} style={{ flex: 1 }} />
        </View>
      </View>
    </ScreenContainer>
  );
}
