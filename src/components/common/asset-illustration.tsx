import { palette, radii, typography } from '@/src/core/theme/tokens';
import { getSvgIllustration } from '@/src/components/common/asset-svg';
import { getAssetDescriptor } from '@/src/data/assets-map/asset-registry';
import { AssetKey } from '@/src/types/domain';
import { Text, View } from 'react-native';

type Props = {
  assetKey: AssetKey;
  size?: number;
  label?: string;
};

export function AssetIllustration({ assetKey, size = 96, label }: Props) {
  const descriptor = getAssetDescriptor(assetKey);
  const SvgIllustration = getSvgIllustration(assetKey);
  const isLetterAsset = assetKey.startsWith('letter_');
  const useLetterSvgOnly = Boolean(SvgIllustration && isLetterAsset);

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 3,
        backgroundColor: useLetterSvgOnly ? 'transparent' : isLetterAsset ? 'rgba(255,252,247,0.96)' : descriptor.colors[0],
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderWidth: useLetterSvgOnly ? 0 : SvgIllustration ? 1 : 0,
        borderColor: useLetterSvgOnly ? 'transparent' : isLetterAsset ? 'rgba(27,36,48,0.08)' : 'rgba(255,255,255,0.58)',
      }}>
      {SvgIllustration && !useLetterSvgOnly ? (
        <View
          style={{
            position: 'absolute',
            width: size * 0.82,
            height: size * 0.82,
            borderRadius: isLetterAsset ? size * 0.24 : size * 0.28,
            backgroundColor: isLetterAsset ? 'rgba(242,230,214,0.9)' : 'rgba(255,255,255,0.24)',
            borderWidth: isLetterAsset ? 1 : 0,
            borderColor: isLetterAsset ? 'rgba(27,36,48,0.08)' : 'transparent',
          }}
        />
      ) : null}
      {SvgIllustration ? (
        <View
          style={{
            width: useLetterSvgOnly ? size : size * 0.9,
            height: useLetterSvgOnly ? size : size * 0.9,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: useLetterSvgOnly ? 1 : isLetterAsset ? 0.86 : 1,
          }}>
          <SvgIllustration size={useLetterSvgOnly ? size : size * 0.9} />
        </View>
      ) : null}
      <View
        style={{
          position: 'absolute',
          width: size * 0.8,
          height: size * 0.8,
          borderRadius: size,
          backgroundColor: descriptor.colors[1],
          top: size * 0.08,
          right: -size * 0.12,
          display: SvgIllustration ? 'none' : 'flex',
        }}
      />
      <View
        style={{
          width: isLetterAsset ? size * 0.62 : size * 0.46,
          height: isLetterAsset ? size * 0.62 : size * 0.46,
          borderRadius: isLetterAsset ? size * 0.2 : size,
          backgroundColor: descriptor.colors[2],
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: isLetterAsset ? 4 : 3,
          borderColor: 'rgba(255,255,255,0.7)',
          display: SvgIllustration ? 'none' : 'flex',
          transform: isLetterAsset ? [{ rotate: '-4deg' }] : undefined,
        }}>
        <Text style={{ fontSize: isLetterAsset ? Math.max(28, size * 0.28) : Math.max(18, size * 0.16), fontWeight: '800', color: palette.text }}>
          {label ?? descriptor.label}
        </Text>
      </View>
    </View>
  );
}

