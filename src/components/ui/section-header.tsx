import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle?: string;
  rightLabel?: string;
};

export function SectionHeader({ title, subtitle, rightLabel }: Props) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: spacing.md }}>
      <View style={{ flex: 1 }}>
        <View style={{ width: 44, height: 3, borderRadius: 999, backgroundColor: palette.primary, marginBottom: spacing.sm }} />
        <Text style={{ color: palette.text, ...textStyles.sectionTitle }}>{title}</Text>
        {subtitle ? <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>{subtitle}</Text> : null}
      </View>
      {rightLabel ? <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{rightLabel}</Text> : null}
    </View>
  );
}
