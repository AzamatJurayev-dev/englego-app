import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { ChildProfile } from '@/src/types/domain';
import { Pressable, Text, View } from 'react-native';

type Props = {
  profiles: ChildProfile[];
  activeProfileId: string;
  onSelect: (profileId: string) => void;
};

export function ProfileSwitcher({ profiles, activeProfileId, onSelect }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: spacing.sm,
        padding: spacing.xs,
        borderRadius: radii.xl,
        backgroundColor: 'rgba(255,252,247,0.72)',
        borderWidth: 1,
        borderColor: palette.border,
        ...shadows.soft,
      }}>
      {profiles.map((profile) => (
        <Pressable
          key={profile.id}
          onPress={() => onSelect(profile.id)}
          style={{
            flex: 1,
            padding: spacing.sm,
            borderRadius: radii.lg,
            backgroundColor: profile.id === activeProfileId ? palette.ink : 'transparent',
            borderWidth: 1,
            borderColor: profile.id === activeProfileId ? 'rgba(217,178,111,0.3)' : 'transparent',
            alignItems: 'center',
            minHeight: 92,
            justifyContent: 'center',
          }}>
          <AssetIllustration assetKey={profile.avatarAsset} size={48} />
          <Text style={{ color: profile.id === activeProfileId ? '#FFFFFF' : palette.text, marginTop: spacing.xs, ...textStyles.caption }}>
            {profile.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
