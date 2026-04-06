import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { Flame } from 'lucide-react-native';
import { Text, View } from 'react-native';

export function ComboBadge({ combo }: { combo: number }) {
  if (combo < 2) {
    return null;
  }

  return (
    <View style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: radii.pill, backgroundColor: '#FFE5D7', alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
      <AppIcon icon={Flame} size={14} color={palette.primaryDark} />
      <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{combo}x combo</Text>
    </View>
  );
}
