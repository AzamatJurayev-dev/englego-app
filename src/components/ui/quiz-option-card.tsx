import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { Pressable, Text, View } from 'react-native';

type Props = {
  label: string;
  imageKey?: string;
  selected?: boolean;
  correct?: boolean;
  wrong?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export function QuizOptionCard({ label, imageKey, selected, correct, wrong, disabled, onPress }: Props) {
  const backgroundColor = correct ? '#E5F9EE' : wrong ? '#FFE8E8' : selected ? '#FFF2E7' : palette.surface;
  const borderColor = correct ? palette.success : wrong ? palette.danger : selected ? palette.primary : palette.borderSoft;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        borderRadius: radii.lg,
        borderWidth: 2,
        borderColor,
        padding: spacing.md,
        backgroundColor,
        opacity: pressed ? 0.96 : 1,
        transform: [{ scale: pressed ? 0.99 : 1 }],
        ...shadows.soft,
      })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        {imageKey ? <AssetIllustration assetKey={imageKey} size={60} /> : null}
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.text, ...textStyles.cardTitle }}>{label}</Text>
          <Text style={{ color: correct ? palette.success : wrong ? palette.danger : palette.textMuted, marginTop: 4, ...textStyles.caption }}>
            {correct ? "To'g'ri javob" : wrong ? "Yana bir bor urinib ko'ring" : "Tanlash uchun bosing"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
