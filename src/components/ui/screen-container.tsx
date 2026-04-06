import { palette, spacing } from '@/src/core/theme/tokens';
import { ScreenBackground } from '@/src/components/ui/screen-background';
import { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = PropsWithChildren<{
  scroll?: boolean;
  padded?: boolean;
  accent?: string;
}>;

export function ScreenContainer({ children, scroll = true, padded = true, accent }: Props) {
  const insets = useSafeAreaInsets();

  const content = (
    <View
      style={{
        flex: 1,
        paddingHorizontal: padded ? spacing.lg : 0,
        paddingBottom: spacing.xxxl + insets.bottom,
      }}>
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScreenBackground accent={accent}>
        {scroll ? (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </ScreenBackground>
    </SafeAreaView>
  );
}
