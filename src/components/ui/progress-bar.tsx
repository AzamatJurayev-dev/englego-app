import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { DimensionValue, Text, View } from 'react-native';

type Props = {
  progress: number;
  label?: string;
  color?: string;
  tone?: string;
};

export function ProgressBar({ progress, label, color = palette.secondary, tone = '#F1E5D8' }: Props) {
  const width = `${Math.max(0, Math.min(100, progress))}%` as DimensionValue;

  return (
    <View>
      {label ? <Text style={{ color: palette.textSoft, marginBottom: spacing.xs, ...textStyles.caption }}>{label}</Text> : null}
      <View style={{ height: 14, backgroundColor: tone, borderRadius: radii.pill, overflow: 'hidden' }}>
        <View style={{ width, height: '100%', backgroundColor: color, borderRadius: radii.pill }} />
      </View>
    </View>
  );
}
