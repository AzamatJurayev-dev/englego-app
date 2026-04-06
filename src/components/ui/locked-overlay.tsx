import { palette, radii } from '@/src/core/theme/tokens';
import { Text, View } from 'react-native';

export function LockedOverlay() {
  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        borderRadius: radii.lg,
        backgroundColor: 'rgba(35,49,77,0.08)',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ color: palette.text, fontSize: 18 }}>🔒</Text>
      <Text style={{ color: palette.text, fontWeight: '800', marginTop: 6 }}>Avvalgi darsni tugating</Text>
    </View>
  );
}

