import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppIcon } from '@/src/components/ui/app-icon';
import { HeroBanner } from '@/src/components/ui/hero-banner';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { ONBOARDING_SLIDES } from '@/src/constants/messages';
import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { router } from 'expo-router';
import { Check, Sparkles, Wand2 } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Text, View } from 'react-native';

export function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const slide = ONBOARDING_SLIDES[index];
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);
  const intro = useRef(new Animated.Value(0)).current;

  const next = async () => {
    if (index < ONBOARDING_SLIDES.length - 1) {
      setIndex((current) => current + 1);
      return;
    }

    await completeOnboarding();
    router.replace('/home');
  };

  useEffect(() => {
    intro.setValue(0);
    Animated.timing(intro, {
      toValue: 1,
      duration: 460,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [index, intro]);

  return (
    <ScreenContainer scroll={false} accent={palette.lavender}>
      <View style={{ flex: 1, justifyContent: 'space-between', paddingVertical: spacing.lg, gap: spacing.lg }}>
        <View style={{ gap: spacing.lg }}>
          <View
            style={{
              borderRadius: 32,
              overflow: 'hidden',
              backgroundColor: palette.ink,
              borderWidth: 1,
              borderColor: 'rgba(217,178,111,0.26)',
              shadowColor: '#1B2430',
              shadowOffset: { width: 0, height: 18 },
              shadowOpacity: 0.16,
              shadowRadius: 28,
              elevation: 6,
            }}>
            <View
              style={{
                position: 'absolute',
                width: 170,
                height: 170,
                borderRadius: 999,
                backgroundColor: palette.sky,
                opacity: 0.24,
                top: -42,
                right: -24,
              }}
            />
            <View
              style={{
                position: 'absolute',
                width: 120,
                height: 120,
                borderRadius: 36,
                backgroundColor: palette.accent,
                opacity: 0.16,
                bottom: -24,
                left: -18,
                transform: [{ rotate: '16deg' }],
              }}
            />
            <View style={{ padding: spacing.xl }}>
              <Text style={{ color: palette.accent, ...textStyles.caption }}>ENGLEGO BOSHLANISHI</Text>
              <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Birinchi taassurotdayoq qiziqtiradigan start</Text>
              <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
                Bu ilova bolaga ortiqcha yuk bermasdan, kunlik ritm bilan inglizchani tabiiy o'rgatish uchun yig'ilgan.
              </Text>
            </View>
          </View>

          <Animated.View
            style={{
              opacity: intro,
              transform: [
                {
                  translateY: intro.interpolate({
                    inputRange: [0, 1],
                    outputRange: [22, 0],
                  }),
                },
              ],
            }}>
            <HeroBanner eyebrow={`0${index + 1} / 0${ONBOARDING_SLIDES.length}`} title={slide.title} subtitle={slide.description} assetKey={slide.asset} accent={palette.sky} />
          </Animated.View>

          <AppCard color={palette.surface}>
            <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>FIRST RUN SETUP</Text>
            <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.cardTitle }}>Birinchi sessiyada nimalar tayyor?</Text>
            <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
              {[
                "Qisqa darslar va aniq navbatdagi qadam",
                "Rasmli kartalar, audio va interaktiv mini-o'yinlar",
                "Sovrinlar, unlock'lar va ko'rinadigan progress yo'li",
              ].map((item) => (
                <View
                  key={item}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    borderRadius: radii.lg,
                    backgroundColor: '#FFFFFF',
                    paddingHorizontal: spacing.md,
                    paddingVertical: spacing.md,
                    borderWidth: 1,
                    borderColor: palette.border,
                  }}>
                  <AppIcon icon={Check} size={14} color={palette.primaryDark} />
                  <Text style={{ flex: 1, color: palette.textSoft, ...textStyles.bodySmall }}>{item}</Text>
                </View>
              ))}
            </View>
            <View
              style={{
                marginTop: spacing.md,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.sm,
                padding: spacing.md,
                borderRadius: radii.lg,
                backgroundColor: palette.surfaceSoft,
              }}>
              <AppIcon icon={Wand2} size={16} color={palette.secondary} />
              <Text style={{ flex: 1, color: palette.text, ...textStyles.bodySmall }}>Ilova ichidagi til, reward va flow bolalar uchun soddalashtirilgan.</Text>
            </View>
          </AppCard>
        </View>

        <View style={{ gap: spacing.lg }}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.sm }}>
            {ONBOARDING_SLIDES.map((item, itemIndex) => (
              <View
                key={item.id}
                style={{
                  width: itemIndex === index ? 36 : 12,
                  height: 12,
                  borderRadius: 99,
                  backgroundColor: itemIndex === index ? palette.primary : '#E8DDD1',
                }}
              />
            ))}
          </View>
          <AppButton
            label={index === ONBOARDING_SLIDES.length - 1 ? 'Boshlash' : 'Keyingi'}
            onPress={next}
            icon={<AppIcon icon={Sparkles} size={16} color={palette.ink} />}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
