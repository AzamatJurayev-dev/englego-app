import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

type Props = {
  title: string;
  subtitle?: string;
  back?: boolean;
  rightLabel?: string;
  onRightPress?: () => void;
};

export function AppHeader({ title, subtitle, back = true, rightLabel, onRightPress }: Props) {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/home');
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 }}>
        {back ? (
          <Pressable
            onPress={handleBack}
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: palette.surface,
              borderWidth: 1,
              borderColor: palette.border,
            }}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path d="M14.5 6.5L9 12l5.5 5.5" stroke={palette.text} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        ) : null}
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.text, ...textStyles.pageTitle }}>{title}</Text>
          {subtitle ? <Text style={{ color: palette.textSoft, marginTop: 2, ...textStyles.bodySmall }}>{subtitle}</Text> : null}
        </View>
      </View>
      {rightLabel ? (
        <Pressable
          onPress={onRightPress}
          style={{
            minHeight: 36,
            paddingHorizontal: spacing.md,
            borderRadius: radii.pill,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: palette.surface,
            borderWidth: 1,
            borderColor: palette.border,
          }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{rightLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
