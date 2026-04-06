import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { Text, View } from 'react-native';

export function StreakCard({ days }: { days: number }) {
  return (
    <View
      style={{
        backgroundColor: palette.surface,
        borderRadius: radii.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: palette.border,
        ...shadows.card,
      }}>
      <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>RITM</Text>
      <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.pageTitle }}>{days} kun</Text>
      <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>Har kuni oz-ozdan mashq qilish ajoyib odat.</Text>
    </View>
  );
}
