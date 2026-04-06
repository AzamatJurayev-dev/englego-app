import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { ReactNode } from 'react';
import { Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
  eyebrow?: string;
  right?: ReactNode;
  tint?: string;
};

export function InfoCard({ title, subtitle, eyebrow, right, tint = '#F6F8FF' }: Props) {
  return (
    <View
      style={{
        borderRadius: radii.xl,
        backgroundColor: tint,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: palette.border,
        ...shadows.card,
        gap: spacing.sm,
      }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.72)',
        }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          {eyebrow ? <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{eyebrow}</Text> : null}
          <Text style={{ color: palette.text, marginTop: eyebrow ? spacing.xs : 0, ...textStyles.cardTitle }}>{title}</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>{subtitle}</Text>
        </View>
        {right ? <View>{right}</View> : null}
      </View>
    </View>
  );
}
