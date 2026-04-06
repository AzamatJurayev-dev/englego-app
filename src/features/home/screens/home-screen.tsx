import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppIcon } from '@/src/components/ui/app-icon';
import { ChallengeCard } from '@/src/components/ui/challenge-card';
import { MistakeReviewCard } from '@/src/components/ui/mistake-review-card';
import { ProgressBar } from '@/src/components/ui/progress-bar';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { ChildProfile } from '@/src/types/domain';
import { getLessons } from '@/src/utils/content';
import { getReviewLessonIdFromMistakes } from '@/src/utils/progression';
import { router } from 'expo-router';
import { ArrowRight, Brain, Compass, Crown, Flame, ShieldCheck, Sparkles, Star, Zap } from 'lucide-react-native';
import { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, Text, View, useWindowDimensions } from 'react-native';

function QuickPill({
  label,
  value,
  tint,
  icon,
}: {
  label: string;
  value: string | number;
  tint: string;
  icon: ReactNode;
}) {
  return (
    <View
      style={{
        flex: 1,
        minWidth: 92,
        borderRadius: radii.lg,
        backgroundColor: tint,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.18)',
        gap: spacing.sm,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
        <Text style={{ color: 'rgba(255,255,255,0.72)', ...textStyles.caption }}>{label}</Text>
        {icon}
      </View>
      <Text style={{ color: '#FFFFFF', ...textStyles.sectionTitle }}>{value}</Text>
    </View>
  );
}

function SpotlightCard({
  title,
  subtitle,
  eyebrow,
  assetKey,
  onPress,
  accent,
}: {
  title: string;
  subtitle: string;
  eyebrow: string;
  assetKey: string;
  onPress: () => void;
  accent: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        borderRadius: 28,
        overflow: 'hidden',
        backgroundColor: palette.surface,
        borderWidth: 1,
        borderColor: palette.border,
        padding: spacing.lg,
        transform: [{ scale: pressed ? 0.985 : 1 }],
        ...shadows.card,
      })}>
      <View
        style={{
          position: 'absolute',
          top: -18,
          right: -18,
          width: 126,
          height: 126,
          borderRadius: 999,
          backgroundColor: accent,
          opacity: 0.14,
        }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{eyebrow}</Text>
          <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.cardTitle }}>{title}</Text>
          <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>{subtitle}</Text>
        </View>
        <AssetIllustration assetKey={assetKey} size={74} />
      </View>
      <View style={{ marginTop: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: palette.textMuted, ...textStyles.caption }}>Ochish</Text>
        <AppIcon icon={ArrowRight} size={18} color={palette.primaryDark} />
      </View>
    </Pressable>
  );
}

function ActivityItem({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View
      style={{
        borderRadius: radii.lg,
        backgroundColor: palette.surfaceSoft,
        borderWidth: 1,
        borderColor: palette.border,
        padding: spacing.md,
      }}>
      <Text style={{ color: palette.text, ...textStyles.body }}>{title}</Text>
      <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.caption }}>{subtitle}</Text>
    </View>
  );
}

function QuickEntry({
  label,
  subtitle,
  icon,
  onPress,
}: {
  label: string;
  subtitle: string;
  icon: ReactNode;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 118,
        borderRadius: radii.xl,
        backgroundColor: palette.surface,
        borderWidth: 1,
        borderColor: palette.border,
        padding: spacing.lg,
        justifyContent: 'space-between',
        transform: [{ scale: pressed ? 0.985 : 1 }],
        ...shadows.card,
      })}>
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 16,
          backgroundColor: palette.surfaceTint,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {icon}
      </View>
      <View>
        <Text style={{ color: palette.text, ...textStyles.cardTitle }}>{label}</Text>
        <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

function SmartSignal({
  eyebrow,
  title,
  subtitle,
  icon,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
}) {
  return (
    <View
      style={{
        borderRadius: radii.xl,
        backgroundColor: 'rgba(255,252,247,0.12)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.14)',
        padding: spacing.md,
        gap: spacing.sm,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md }}>
        <Text style={{ color: palette.accent, ...textStyles.caption }}>{eyebrow}</Text>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.08)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {icon}
        </View>
      </View>
      <Text style={{ color: '#FFFFFF', ...textStyles.cardTitle }}>{title}</Text>
      <Text style={{ color: 'rgba(255,255,255,0.72)', ...textStyles.bodySmall }}>{subtitle}</Text>
    </View>
  );
}

function SessionChip({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: ReactNode;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: radii.pill,
        backgroundColor: 'rgba(255,252,247,0.9)',
        borderWidth: 1,
        borderColor: 'rgba(217,178,111,0.18)',
        transform: [{ scale: pressed ? 0.985 : 1 }],
      })}>
      {icon}
      <Text style={{ color: palette.text, ...textStyles.bodySmall }}>{label}</Text>
    </Pressable>
  );
}

function HomeTopBar({
  childName,
  streakDays,
}: {
  childName: string;
  streakDays: number;
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
      }}>
      <View style={{ flex: 1 }}>
        <View
          style={{
            alignSelf: 'flex-start',
            paddingHorizontal: spacing.sm,
            paddingVertical: 6,
            borderRadius: radii.pill,
            backgroundColor: 'rgba(255,252,247,0.84)',
            borderWidth: 1,
            borderColor: palette.border,
          }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>ENGLEGO HOME</Text>
        </View>
        <Text style={{ color: palette.text, marginTop: spacing.sm, ...textStyles.pageTitle }}>{childName} uchun bugungi oqim</Text>
        <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>
          {streakDays > 0 ? `${streakDays} kunlik ritm davom etyapti.` : "Bugun yangi ritmni shu yerdan boshlab beramiz."}
        </Text>
      </View>
      <Pressable
        onPress={() => router.push('/parent-dashboard')}
        style={({ pressed }) => ({
          minWidth: 88,
          minHeight: 84,
          borderRadius: radii.xl,
          backgroundColor: palette.surface,
          borderWidth: 1,
          borderColor: palette.border,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          transform: [{ scale: pressed ? 0.985 : 1 }],
          ...shadows.card,
        })}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 14,
            backgroundColor: palette.surfaceTint,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <AppIcon icon={Crown} size={18} color={palette.primaryDark} />
        </View>
        <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>Ota-ona</Text>
      </Pressable>
    </View>
  );
}

function HomeProfileDeck({
  profiles,
  activeProfileId,
  onSelect,
}: {
  profiles: ChildProfile[];
  activeProfileId: string;
  onSelect: (profileId: string) => void;
}) {
  const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? profiles[0];
  const secondaryProfiles = profiles.filter((profile) => profile.id !== activeProfile?.id);

  if (!activeProfile) {
    return null;
  }

  return (
    <View
      style={{
        borderRadius: 30,
        backgroundColor: 'rgba(255,252,247,0.8)',
        borderWidth: 1,
        borderColor: palette.border,
        padding: spacing.md,
        gap: spacing.md,
        ...shadows.card,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md }}>
        <View>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>FAOL PROFIL</Text>
          <Text style={{ color: palette.text, marginTop: 4, ...textStyles.cardTitle }}>{activeProfile.name}</Text>
        </View>
        <View
          style={{
            paddingHorizontal: spacing.sm,
            paddingVertical: 6,
            borderRadius: radii.pill,
            backgroundColor: palette.surfaceTint,
          }}>
          <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{profiles.length} profil</Text>
        </View>
      </View>

      <Pressable
        onPress={() => onSelect(activeProfile.id)}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.md,
          borderRadius: radii.xl,
          backgroundColor: palette.ink,
          borderWidth: 1,
          borderColor: 'rgba(217,178,111,0.28)',
          padding: spacing.md,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        })}>
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 22,
            backgroundColor: 'rgba(255,255,255,0.08)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <AssetIllustration assetKey={activeProfile.avatarAsset} size={52} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.accent, ...textStyles.caption }}>ACTIVE CHILD</Text>
          <Text style={{ color: '#FFFFFF', marginTop: 4, ...textStyles.cardTitle }}>{activeProfile.name}</Text>
          <Text style={{ color: 'rgba(255,255,255,0.72)', marginTop: 4, ...textStyles.bodySmall }}>Hozirgi home va tavsiyalar shu profilga moslashadi.</Text>
        </View>
      </Pressable>

      {secondaryProfiles.length > 0 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {secondaryProfiles.map((profile) => (
            <Pressable
              key={profile.id}
              onPress={() => onSelect(profile.id)}
              style={({ pressed }) => ({
                minWidth: 132,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.sm,
                paddingHorizontal: spacing.sm,
                paddingVertical: spacing.sm,
                borderRadius: radii.lg,
                backgroundColor: palette.surface,
                borderWidth: 1,
                borderColor: palette.borderSoft,
                transform: [{ scale: pressed ? 0.985 : 1 }],
              })}>
              <AssetIllustration assetKey={profile.avatarAsset} size={30} />
              <Text style={{ color: palette.text, ...textStyles.bodySmall }}>{profile.name}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export function HomeScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const useHeroColumn = width < 520;
  const useHorizontalStats = width >= 560;
  const useInlineActions = width >= 520;
  const useSplitSpotlights = width >= 720;
  const useSplitDashboard = width >= 760;
  const introValues = useRef(Array.from({ length: 7 }, () => new Animated.Value(0))).current;
  const glowFloat = useRef(new Animated.Value(0)).current;
  const settings = useAppStore((state) => state.settings);
  const stats = useAppStore((state) => state.stats);
  const lessonProgress = useAppStore((state) => state.lessonProgress);
  const profiles = useAppStore((state) => state.profiles);
  const activeProfileId = useAppStore((state) => state.activeProfileId);
  const switchProfile = useAppStore((state) => state.switchProfile);
  const dailyChallenge = useAppStore((state) => state.dailyChallenge);
  const mistakeEntries = useAppStore((state) => state.mistakeEntries);
  const recentActivity = useAppStore((state) => state.recentActivity);
  const allLessons = getLessons();
  const continueLesson = allLessons.find((lesson) => lessonProgress[lesson.id]?.unlocked && !lessonProgress[lesson.id]?.completedLearn) ?? allLessons[0];
  const completedLessons = allLessons.filter((lesson) => lessonProgress[lesson.id]?.completedLearn).length;
  const progressPercent = allLessons.length === 0 ? 0 : (completedLessons / allLessons.length) * 100;
  const topActivity = recentActivity.slice(0, 2);
  const smartSignal =
    mistakeEntries.length > 0
      ? {
          eyebrow: 'RECOVERY MODE',
          title: `${mistakeEntries.length} ta karta review kutyapti`,
          subtitle: "Bugungi eng foydali qadam review qilish bo'ladi. Shu bilan momentum tezroq tiklanadi.",
          icon: <AppIcon icon={ShieldCheck} size={18} color="#FFFFFF" />,
        }
      : stats.streakDays >= 5
        ? {
            eyebrow: 'HOT STREAK',
            title: `${stats.streakDays} kunlik seriya ushlanib turibdi`,
            subtitle: "Bugun faqat bitta qisqa sessiya ham yetadi. Seriyani sovutib yubormang.",
            icon: <AppIcon icon={Flame} size={18} color="#FFFFFF" />,
          }
        : {
            eyebrow: 'BOOST WINDOW',
            title: "Bugun yangi mini sessiya ochish uchun yaxshi vaqt",
            subtitle: "Challenge yoki keyingi darsdan boshlansa, home yanada jonli his qiladi.",
            icon: <AppIcon icon={Zap} size={18} color="#FFFFFF" />,
          };
  const heroOrbTranslateY = glowFloat.interpolate({
    inputRange: [0, 1],
    outputRange: [-8, 10],
  });
  const heroTileTranslateY = glowFloat.interpolate({
    inputRange: [0, 1],
    outputRange: [10, -10],
  });

  useEffect(() => {
    Animated.stagger(
      90,
      introValues.map((value) =>
        Animated.timing(value, {
          toValue: 1,
          duration: 560,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowFloat, {
          toValue: 1,
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(glowFloat, {
          toValue: 0,
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [glowFloat, introValues]);

  function getIntroStyle(index: number, distance = 24) {
    return {
      opacity: introValues[index],
      transform: [
        {
          translateY: introValues[index].interpolate({
            inputRange: [0, 1],
            outputRange: [distance, 0],
          }),
        },
      ],
    } as const;
  }

  return (
    <ScreenContainer accent={palette.sky}>
      <View style={{ paddingTop: spacing.lg, gap: spacing.xl }}>
        <Animated.View style={getIntroStyle(0, 18)}>
          <HomeTopBar childName={settings.childName} streakDays={stats.streakDays} />
        </Animated.View>

        <Animated.View style={getIntroStyle(1, 20)}>
          <HomeProfileDeck profiles={profiles} activeProfileId={activeProfileId} onSelect={switchProfile} />
        </Animated.View>

        <Animated.View style={getIntroStyle(2, 26)}>
          <View
            style={{
              borderRadius: 34,
              overflow: 'hidden',
              backgroundColor: palette.ink,
              borderWidth: 1,
              borderColor: 'rgba(217,178,111,0.3)',
              ...shadows.floating,
            }}>
            <Animated.View
              style={{
                position: 'absolute',
                top: -56,
                right: -26,
                width: 184,
                height: 184,
                borderRadius: 999,
                backgroundColor: palette.primary,
                opacity: 0.24,
                transform: [{ translateY: heroOrbTranslateY }],
              }}
            />
            <Animated.View
              style={{
                position: 'absolute',
                bottom: -46,
                left: -24,
                width: 148,
                height: 148,
                borderRadius: 38,
                backgroundColor: palette.secondary,
                opacity: 0.42,
                transform: [{ rotate: '16deg' }, { translateY: heroTileTranslateY }],
              }}
            />
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                backgroundColor: 'rgba(255,255,255,0.15)',
              }}
            />

            <View style={{ padding: spacing.lg, gap: spacing.lg }}>
              <View style={{ flexDirection: useHeroColumn ? 'column' : 'row', alignItems: useHeroColumn ? 'flex-start' : 'center', gap: spacing.md }}>
                <View style={{ flex: 1 }}>
                  <View
                    style={{
                      alignSelf: 'flex-start',
                      paddingHorizontal: 11,
                      paddingVertical: 6,
                      borderRadius: radii.pill,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      borderWidth: 1,
                      borderColor: 'rgba(217,178,111,0.28)',
                    }}>
                    <Text style={{ color: palette.accent, ...textStyles.caption }}>DAILY DASHBOARD</Text>
                  </View>
                  <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Bugungi oqim bir joyda</Text>
                  <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.xs, ...textStyles.bodySmall }}>
                    Qaytish darsi, challenge va review uchun qisqa premium boshqaruv markazi.
                  </Text>
                </View>
                <Animated.View style={{ alignSelf: useHeroColumn ? 'center' : 'auto', transform: [{ translateY: heroOrbTranslateY }] }}>
                  <AssetIllustration assetKey={continueLesson?.thumbnailAsset ?? 'mascot_sun'} size={82} />
                </Animated.View>
              </View>

              <View style={{ flexDirection: useHorizontalStats ? 'row' : 'column', gap: spacing.md }}>
                <QuickPill
                  label="Yulduzlar"
                  value={stats.totalStars}
                  tint="rgba(181,138,82,0.22)"
                  icon={<AppIcon icon={Star} size={15} color="#FFFFFF" />}
                />
                <QuickPill
                  label="Streak"
                  value={`${stats.streakDays} kun`}
                  tint="rgba(159,191,210,0.2)"
                  icon={<AppIcon icon={Flame} size={15} color="#FFFFFF" />}
                />
                <QuickPill
                  label="Momentum"
                  value={`${Math.round(progressPercent)}%`}
                  tint="rgba(255,255,255,0.08)"
                  icon={<AppIcon icon={Sparkles} size={15} color="#FFFFFF" />}
                />
              </View>

              <SmartSignal eyebrow={smartSignal.eyebrow} title={smartSignal.title} subtitle={smartSignal.subtitle} icon={smartSignal.icon} />

              <View
                style={{
                  borderRadius: radii.xl,
                  backgroundColor: 'rgba(255,252,247,0.96)',
                  padding: spacing.md,
                  borderWidth: 1,
                  borderColor: 'rgba(217,178,111,0.2)',
                }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.md }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>FEATURED LESSON</Text>
                    <Text style={{ color: palette.text, marginTop: 4, ...textStyles.sectionTitle }}>{continueLesson?.title ?? 'Birinchi dars'}</Text>
                    <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.bodySmall }}>Eng mos keyingi qadam shu yerdan davom etadi.</Text>
                  </View>
                  <View
                    style={{
                      minWidth: 72,
                      paddingHorizontal: spacing.sm,
                      paddingVertical: spacing.xs,
                      borderRadius: radii.pill,
                      backgroundColor: palette.surfaceTint,
                      alignItems: 'center',
                    }}>
                    <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>{Math.round(progressPercent)}%</Text>
                  </View>
                </View>
                <View style={{ marginTop: spacing.md }}>
                  <ProgressBar progress={progressPercent} color={palette.primary} label={`${completedLessons}/${allLessons.length} dars tugagan`} />
                </View>
                <View style={{ marginTop: spacing.md, flexDirection: useInlineActions ? 'row' : 'column', gap: spacing.sm }}>
                  <AppButton
                    label="Darsni davom ettirish"
                    onPress={() => router.push(`/lesson/${continueLesson?.id ?? allLessons[0].id}`)}
                    fullWidth={!useInlineActions}
                    style={useInlineActions ? { flex: 1 } : undefined}
                    icon={<AppIcon icon={ArrowRight} size={16} color={palette.ink} />}
                  />
                  <AppButton
                    label="Review'ga o'tish"
                    variant="ghost"
                    onPress={() => router.push('/review')}
                    fullWidth={!useInlineActions}
                    style={useInlineActions ? { flex: 1 } : undefined}
                    icon={<AppIcon icon={Sparkles} size={16} color={palette.text} />}
                  />
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        <Animated.View style={[getIntroStyle(3, 24), { flexDirection: useSplitSpotlights ? 'row' : 'column', gap: spacing.md }]}>
          <SpotlightCard
            eyebrow="BUGUNGI CHALLENGE"
            title={dailyChallenge?.title ?? 'Yangi challenge tayyor'}
            subtitle={dailyChallenge?.subtitle ?? "Bugungi challenge ochilishi bilan yulduz va tanga yig'ishni boshlang."}
            assetKey="reward_star"
            accent={palette.primary}
            onPress={() => (dailyChallenge ? router.push(`/lesson/${dailyChallenge.lessonId}`) : router.push('/progress'))}
          />
          <SpotlightCard
            eyebrow="XATO USTAXONASI"
            title={mistakeEntries.length > 0 ? `${mistakeEntries.length} ta review kartasi` : 'Review maydoni toza'}
            subtitle={
              mistakeEntries.length > 0
                ? "Qiynalgan so'zlarni tezda qayta mashq qilib, bolani yana momentumga qaytaring."
                : "Hozircha review kerak emas. Bu yaxshi signal."
            }
            assetKey="reward_badge"
            accent={palette.secondary}
            onPress={() => router.push('/review')}
          />
        </Animated.View>

        <Animated.View style={[getIntroStyle(5, 26), { flexDirection: useSplitDashboard ? 'row' : 'column', gap: spacing.lg }]}>
          <AppCard color={palette.surface} style={useSplitDashboard ? { flex: 1.2 } : undefined}>
            <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>MOMENTUM PANEL</Text>
            <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.cardTitle }}>Oxirgi harakatlar va ritm</Text>
            <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
              {topActivity.length > 0 ? (
                topActivity.map((activity) => <ActivityItem key={activity.id} title={activity.title} subtitle={activity.subtitle} />)
              ) : (
                <ActivityItem title="Yangi sessiya kutilmoqda" subtitle="Birinchi dars yoki o'yin boshlanganidan keyin bu blok jonlanadi." />
              )}
            </View>
            <View style={{ marginTop: spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
              <SessionChip
                label="Quick lesson"
                icon={<AppIcon icon={Zap} size={16} color={palette.primaryDark} />}
                onPress={() => router.push(`/lesson/${continueLesson?.id ?? allLessons[0].id}`)}
              />
              <SessionChip
                label="Challenge"
                icon={<AppIcon icon={Star} size={16} color={palette.primaryDark} />}
                onPress={() => (dailyChallenge ? router.push(`/lesson/${dailyChallenge.lessonId}`) : router.push('/progress'))}
              />
              <SessionChip
                label="Deep review"
                icon={<AppIcon icon={Brain} size={16} color={palette.secondary} />}
                onPress={() => router.push('/review')}
              />
            </View>
          </AppCard>

          <AppCard color={palette.surfaceSoft} style={useSplitDashboard ? { flex: 0.8 } : undefined}>
            <Text style={{ color: palette.secondary, ...textStyles.caption }}>QUICK ENTRY</Text>
            <View style={{ marginTop: spacing.sm, gap: spacing.sm, flexDirection: 'column' }}>
              <QuickEntry
                label="Yo'l"
                subtitle="Bosqichlar va bo'limlar"
                icon={<AppIcon icon={Compass} size={18} color={palette.primaryDark} />}
                onPress={() => router.push('/journey')}
              />
              <QuickEntry
                label="Progress"
                subtitle="Yutuqlar va stickerlar"
                icon={<AppIcon icon={Star} size={18} color={palette.primaryDark} />}
                onPress={() => router.push('/progress')}
              />
              <QuickEntry
                label="Sozlamalar"
                subtitle="Profil va qurilma"
                icon={<AppIcon icon={Sparkles} size={18} color={palette.secondary} />}
                onPress={() => router.push('/settings')}
              />
            </View>
          </AppCard>
        </Animated.View>

        <Animated.View style={[getIntroStyle(6, 28), { gap: spacing.md }]}>
          <MistakeReviewCard
            mistakes={mistakeEntries}
            onPress={() =>
              router.push({ pathname: `/game/${getReviewLessonIdFromMistakes(mistakeEntries.map((item) => item.vocabularyId))}`, params: { gameType: 'mistake_review' } })
            }
          />

          <AppCard color={palette.surface}>
            <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>LEARNING HUB</Text>
            <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.cardTitle }}>Yo'l va bo'limlar alohida tabga ko'chdi</Text>
            <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>
              Home endi qisqa va fokusli. Dars bosqichlari hamda category vitrinasini yangi Yo'l tabida ochasiz.
            </Text>
            <View style={{ marginTop: spacing.md }}>
              <AppButton
                label="Yo'l tabini ochish"
                onPress={() => router.push('/journey')}
                fullWidth
                icon={<AppIcon icon={Compass} size={16} color={palette.ink} />}
              />
            </View>
          </AppCard>
        </Animated.View>
      </View>
    </ScreenContainer>
  );
}
