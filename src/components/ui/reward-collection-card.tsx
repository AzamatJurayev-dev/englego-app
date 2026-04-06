import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { StickerReward } from '@/src/types/domain';
import { Text, View } from 'react-native';

export function RewardCollectionCard({ sticker }: { sticker: StickerReward }) {
  return (
    <View
      style={{
        width: '47.5%',
        backgroundColor: sticker.unlocked ? palette.surface : '#F1ECE5',
        borderRadius: radii.xl,
        padding: spacing.md,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: sticker.unlocked ? palette.border : '#E2D8CA',
        ...shadows.card,
      }}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.7)',
        }}
      />
      <AssetIllustration assetKey={sticker.assetKey} size={80} />
      <Text style={{ color: palette.text, marginTop: spacing.md, textAlign: 'center', ...textStyles.bodySmall }}>{sticker.title}</Text>
      <Text style={{ color: palette.textMuted, marginTop: 4, textAlign: 'center', ...textStyles.caption }}>
        {sticker.unlocked ? 'collection unlocked' : 'collection locked'}
      </Text>
      <View
        style={{
          marginTop: 6,
          minWidth: 68,
          paddingVertical: 6,
          paddingHorizontal: spacing.sm,
          borderRadius: radii.pill,
          backgroundColor: sticker.unlocked ? 'rgba(46,139,87,0.14)' : '#E7DED3',
          alignItems: 'center',
        }}>
        <Text style={{ color: sticker.unlocked ? palette.success : palette.textMuted, ...textStyles.caption }}>
          {sticker.unlocked ? 'Topildi' : 'Yopiq'}
        </Text>
      </View>
    </View>
  );
}
