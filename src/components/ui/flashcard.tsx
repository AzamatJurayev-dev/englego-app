import { AudioButton } from '@/src/components/ui/audio-button';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { VocabularyItem } from '@/src/types/domain';
import { Text, View } from 'react-native';

type Props = {
  item: VocabularyItem;
  showTranslation: boolean;
  soundEnabled?: boolean;
};

export function Flashcard({ item, showTranslation, soundEnabled = true }: Props) {
  const isLetter = item.tags.includes('letter');

  return (
    <View
      style={{
        backgroundColor: palette.surface,
        borderRadius: radii.xl,
        padding: spacing.xl,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: palette.borderSoft,
        overflow: 'hidden',
        ...shadows.floating,
      }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 86,
          backgroundColor: isLetter ? '#EAF6FF' : '#FFF4E4',
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 220,
          height: 220,
          borderRadius: 999,
          backgroundColor: palette.sky,
          opacity: 0.16,
          top: -58,
          right: -30,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 120,
          height: 120,
          borderRadius: 30,
          backgroundColor: palette.accent,
          opacity: 0.12,
          left: -18,
          bottom: -12,
          transform: [{ rotate: '18deg' }],
        }}
      />
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: spacing.lg,
        }}>
        <View style={{ maxWidth: '68%' }}>
          <View
            style={{
              alignSelf: 'flex-start',
              paddingHorizontal: 12,
              paddingVertical: 7,
              borderRadius: radii.pill,
              backgroundColor: isLetter ? '#D7ECFF' : '#FFE5C9',
              borderWidth: 1,
              borderColor: isLetter ? '#B9DFFF' : '#FFD0A7',
            }}>
            <Text style={{ color: isLetter ? '#2A73A8' : '#A45A18', ...textStyles.caption }}>
              {isLetter ? 'HARF KARTASI' : "SO'Z KARTASI"}
            </Text>
          </View>
          <Text style={{ color: palette.text, marginTop: spacing.sm, ...textStyles.cardTitle }}>
            {isLetter ? 'Harfni eshiting va yodlang' : "So'zni eshiting va qaytaring"}
          </Text>
        </View>
        <AudioButton speechId={item.id} text={item.englishWord} word={item.englishWord} soundEnabled={soundEnabled} variant="card" />
      </View>
      <View
        style={{
          width: '100%',
          minHeight: 236,
          borderRadius: radii.xl,
          backgroundColor: '#FFFFFF',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: palette.borderSoft,
        }}>
        <View
          style={{
            position: 'absolute',
            width: '86%',
            height: '82%',
            borderRadius: radii.xl,
            backgroundColor: isLetter ? '#F4FAFF' : '#FFF9F2',
          }}
        />
        <AssetIllustration assetKey={item.image} size={160} label={item.englishWord.slice(0, 2).toUpperCase()} />
      </View>
      <Text style={{ color: palette.text, marginTop: spacing.xl, textAlign: 'center', ...textStyles.word }}>{item.englishWord}</Text>
      {showTranslation ? <Text style={{ color: palette.textSoft, marginTop: spacing.sm, textAlign: 'center', ...textStyles.sectionTitle }}>{item.uzbekTranslation}</Text> : null}
      <View
        style={{
          width: '100%',
          marginTop: spacing.lg,
          padding: spacing.md,
          borderRadius: radii.lg,
          backgroundColor: '#FFFDF8',
          borderWidth: 1,
          borderColor: '#F2E8D9',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: spacing.md,
        }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>MASHQ BLOKI</Text>
          <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>Eshitib, keyin baland ovozda qaytaring</Text>
        </View>
        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: radii.pill,
            backgroundColor: isLetter ? '#E8F5FF' : '#FFF1D8',
          }}>
          <Text style={{ color: isLetter ? '#2A73A8' : '#A45A18', ...textStyles.caption }}>{isLetter ? 'ABC' : 'WORD'}</Text>
        </View>
      </View>
    </View>
  );
}
