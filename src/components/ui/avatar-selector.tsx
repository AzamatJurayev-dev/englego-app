import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { Pressable, Text, View } from 'react-native';

export function AvatarSelector({
  avatars,
  selectedAvatar,
  onSelect,
}: {
  avatars: string[];
  selectedAvatar: string;
  onSelect: (avatar: string) => void;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {avatars.map((avatar) => (
        <Pressable
          key={avatar}
          onPress={() => onSelect(avatar)}
          style={{
            width: 78,
            height: 92,
            borderRadius: radii.lg,
            backgroundColor: selectedAvatar === avatar ? '#FFF4DA' : palette.surface,
            borderWidth: 1,
            borderColor: selectedAvatar === avatar ? palette.accent : palette.borderSoft,
            alignItems: 'center',
            justifyContent: 'center',
            padding: spacing.xs,
          }}>
          <AssetIllustration assetKey={avatar} size={52} />
          <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.caption }}>Tanlash</Text>
        </Pressable>
      ))}
    </View>
  );
}
