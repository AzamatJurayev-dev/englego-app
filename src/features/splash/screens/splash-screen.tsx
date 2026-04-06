import { palette, spacing, textStyles } from '@/src/core/theme/tokens';
import { HeroBanner } from '@/src/components/ui/hero-banner';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { useAppStore } from '@/src/stores/app-store';
import { router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';

export function SplashScreen() {
  const bootState = useAppStore((state) => state.bootState);
  const onboardingCompleted = useAppStore((state) => state.onboardingCompleted);
  const initializeApp = useAppStore((state) => state.initializeApp);
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: -8, duration: 1200, useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 1200, useNativeDriver: true }),
      ]),
    ).start();
  }, [float]);

  useEffect(() => {
    if (bootState === 'ready') {
      router.replace(onboardingCompleted ? '/home' : '/onboarding');
    }
  }, [bootState, onboardingCompleted]);

  return (
    <ScreenContainer scroll={false} accent={palette.accent}>
      <View style={{ flex: 1, justifyContent: 'center', gap: spacing.xl }}>
        <Animated.View style={{ transform: [{ translateY: float }] }}>
          <HeroBanner
            eyebrow="ENGLEGO"
            title="Salom, kichik bilimdon!"
            subtitle="Rasmlar, quvnoq o'yinlar va yulduzlar bilan ingliz tilini o'rganamiz."
            assetKey="mascot_sun"
            accent={palette.sky}
          />
        </Animated.View>
        <View style={{ alignItems: 'center', gap: spacing.sm }}>
          <Text style={{ color: palette.text, ...textStyles.sectionTitle }}>Ma'lumotlar yuklanmoqda...</Text>
          <View style={{ flexDirection: 'row', gap: spacing.xs }}>
            {[0, 1, 2].map((item) => (
              <Animated.View
                key={item}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: [palette.primary, palette.secondary, palette.accent][item],
                  opacity: 0.9,
                }}
              />
            ))}
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
