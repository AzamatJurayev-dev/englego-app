import { AppButton } from '@/src/components/ui/app-button';
import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { DailyChallenge } from '@/src/types/domain';
import { Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';

type Props = {
  challenge: DailyChallenge;
  onPress: () => void;
};

export function ChallengeCard({ challenge, onPress }: Props) {
  return (
    <View
      style={{
        backgroundColor: palette.secondary,
        borderRadius: radii.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: 'rgba(217,178,111,0.34)',
        overflow: 'hidden',
        ...shadows.card,
      }}>
      <View
        style={{
          position: 'absolute',
          right: -18,
          top: -16,
          width: 86,
          height: 86,
          borderRadius: 999,
          backgroundColor: 'rgba(255,255,255,0.08)',
        }}
      />
      <Text style={{ color: palette.accent, ...textStyles.caption }}>Kunlik topshiriq</Text>
      <Text style={{ color: '#FFFFFF', marginTop: spacing.xs, ...textStyles.sectionTitle }}>{challenge.title}</Text>
      <Text style={{ color: 'rgba(255,255,255,0.76)', marginTop: 6, ...textStyles.bodySmall }}>{challenge.subtitle}</Text>
      <View
        style={{
          marginTop: spacing.md,
          alignSelf: 'flex-start',
          paddingHorizontal: spacing.sm,
          paddingVertical: 6,
          borderRadius: radii.pill,
          backgroundColor: 'rgba(255,255,255,0.1)',
        }}>
        <Text style={{ color: '#FFFFFF', ...textStyles.caption }}>
          {challenge.rewardStars} yulduz - {challenge.rewardCoins} tanga
        </Text>
      </View>
      <AppButton
        label={challenge.completed ? 'Bajarilgan' : 'Boshlash'}
        onPress={onPress}
        disabled={challenge.completed}
        style={{ marginTop: spacing.md }}
        icon={<AppIcon icon={Sparkles} size={16} color={palette.ink} />}
      />
    </View>
  );
}
