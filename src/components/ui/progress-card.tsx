import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
  progress: number;
  footnote?: string;
  color?: string;
};

export function ProgressCard({ title, subtitle, progress, footnote, color = palette.secondary }: Props) {
  const safeProgress = Math.max(0, Math.min(100, progress));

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
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>O'SISH TREKI</Text>
          <Text style={{ color: palette.text, ...textStyles.cardTitle }}>{title}</Text>
          <Text style={{ color: palette.textSoft, marginTop: 6, ...textStyles.bodySmall }}>{subtitle}</Text>
        </View>
        <View
          style={{
            minWidth: 64,
            paddingHorizontal: spacing.sm,
            paddingVertical: spacing.xs,
            borderRadius: radii.pill,
            backgroundColor: palette.surfaceTint,
            alignItems: 'center',
          }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{Math.round(safeProgress)}%</Text>
        </View>
      </View>
      <View style={{ marginTop: spacing.lg }}>
        <ProgressBar progress={safeProgress} color={color} />
      </View>
      {footnote ? <Text style={{ color: palette.textMuted, marginTop: spacing.sm, ...textStyles.caption }}>{footnote}</Text> : null}
    </View>
  );
}
