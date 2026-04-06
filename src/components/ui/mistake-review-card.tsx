import { AppButton } from '@/src/components/ui/app-button';
import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { MistakeEntry } from '@/src/types/domain';
import { getVocabularyById } from '@/src/utils/content';
import { ArrowRight, RotateCcw } from 'lucide-react-native';
import { Text, View } from 'react-native';

export function MistakeReviewCard({ mistakes, onPress }: { mistakes: MistakeEntry[]; onPress: () => void }) {
  const preview = mistakes.slice(0, 3).map((item) => getVocabularyById(item.vocabularyId)?.englishWord ?? item.vocabularyId);

  return (
    <View
      style={{
        backgroundColor: palette.surface,
        borderRadius: radii.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: palette.border,
        overflow: 'hidden',
        ...shadows.card,
      }}>
      <View
        style={{
          position: 'absolute',
          right: -10,
          top: -10,
          width: 88,
          height: 88,
          borderRadius: 999,
          backgroundColor: palette.glow,
        }}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>QAYTA MASHQ LABI</Text>
          <Text style={{ color: palette.text, marginTop: 4, ...textStyles.sectionTitle }}>Qayta mashq</Text>
          <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.bodySmall }}>
            Ko'proq qiynalgan so'zlar: {preview.length > 0 ? preview.join(', ') : "Hozircha xatolar yo'q"}
          </Text>
        </View>
        <View
          style={{
            minWidth: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: palette.surfaceSoft,
            borderWidth: 1,
            borderColor: palette.border,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <AppIcon icon={ArrowRight} color={palette.primaryDark} />
        </View>
      </View>
      <AppButton
        label="Xatolarim bilan mashq"
        onPress={onPress}
        disabled={mistakes.length === 0}
        style={{ marginTop: spacing.md }}
        icon={<AppIcon icon={RotateCcw} size={16} color={palette.ink} />}
      />
    </View>
  );
}
