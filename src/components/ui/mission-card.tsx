import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { WeeklyMission } from '@/src/types/domain';
import { Text, View } from 'react-native';

export function MissionCard({ mission }: { mission: WeeklyMission }) {
  const percent = mission.target === 0 ? 0 : (mission.progress / mission.target) * 100;

  return (
    <View
      style={{
        backgroundColor: mission.completed ? '#ECF5F0' : palette.surface,
        borderRadius: radii.xl,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: mission.completed ? '#C9E0D2' : palette.border,
        ...shadows.card,
      }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.text, ...textStyles.cardTitle }}>{mission.title}</Text>
          <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>{mission.subtitle}</Text>
        </View>
        <View
          style={{
            minWidth: 52,
            height: 34,
            borderRadius: 17,
            backgroundColor: mission.completed ? 'rgba(46,139,87,0.12)' : palette.surfaceTint,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: spacing.xs,
          }}>
          <Text style={{ color: mission.completed ? palette.success : palette.primaryDark, ...textStyles.caption }}>
            {mission.progress}/{mission.target}
          </Text>
        </View>
      </View>
      <View style={{ marginTop: spacing.md }}>
        <ProgressBar progress={percent} color={mission.completed ? palette.success : palette.primary} />
      </View>
    </View>
  );
}
