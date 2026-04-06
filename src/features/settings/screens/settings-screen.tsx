import { AppButton } from '@/src/components/ui/app-button';
import { AppCard } from '@/src/components/ui/app-card';
import { AppHeader } from '@/src/components/ui/app-header';
import { AvatarSelector } from '@/src/components/ui/avatar-selector';
import { ProfileSwitcher } from '@/src/components/ui/profile-switcher';
import { RewardBadge } from '@/src/components/ui/reward-badge';
import { ScreenContainer } from '@/src/components/ui/screen-container';
import { StatCard } from '@/src/components/ui/stat-card';
import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { useAppStore } from '@/src/stores/app-store';
import { Trash2, UserPlus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Switch, Text, TextInput, View, useWindowDimensions } from 'react-native';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: spacing.md,
        minHeight: 56,
        paddingHorizontal: spacing.md,
        borderRadius: radii.lg,
        backgroundColor: palette.surfaceSoft,
        borderWidth: 1,
        borderColor: palette.border,
      }}>
      <Text style={{ flex: 1, color: palette.text, ...textStyles.body }}>{label}</Text>
      {children}
    </View>
  );
}

export function SettingsScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 390;
  const settings = useAppStore((state) => state.settings);
  const profiles = useAppStore((state) => state.profiles);
  const activeProfileId = useAppStore((state) => state.activeProfileId);
  const stats = useAppStore((state) => state.stats);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const resetProgress = useAppStore((state) => state.resetProgress);
  const switchProfile = useAppStore((state) => state.switchProfile);
  const createProfile = useAppStore((state) => state.createProfile);
  const [newName, setNewName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('mascot_sun');

  return (
    <ScreenContainer accent={palette.peach}>
      <View style={{ paddingTop: spacing.lg, gap: spacing.lg }}>
        <AppHeader title="Sozlamalar va profil" subtitle="Profil, ovoz va yordam darajasi shu yerda" />

        <View
          style={{
            borderRadius: 32,
            overflow: 'hidden',
            backgroundColor: palette.ink,
            borderWidth: 1,
            borderColor: 'rgba(230,200,174,0.26)',
            shadowColor: '#1B2430',
            shadowOffset: { width: 0, height: 18 },
            shadowOpacity: 0.16,
            shadowRadius: 28,
            elevation: 6,
          }}>
          <View
            style={{
              position: 'absolute',
              top: -34,
              right: -20,
              width: 150,
              height: 150,
              borderRadius: 999,
              backgroundColor: palette.peach,
              opacity: 0.28,
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: -28,
              left: -22,
              width: 124,
              height: 124,
              borderRadius: 32,
              transform: [{ rotate: '18deg' }],
              backgroundColor: 'rgba(217,178,111,0.14)',
            }}
          />
          <View style={{ padding: spacing.xl }}>
            <Text style={{ color: palette.accent, ...textStyles.caption }}>SOZLAMALAR MARKAZI</Text>
            <Text style={{ color: '#FFFFFF', marginTop: spacing.sm, ...textStyles.hero }}>Profil va o'rganish muhiti</Text>
            <Text style={{ color: 'rgba(255,255,255,0.74)', marginTop: spacing.sm, ...textStyles.body }}>
              Ovoz, profil tanlovi, boshlang'ich yordamlar va qurilmadagi ma'lumotlar shu bo'limda boshqariladi.
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.md }}>
          <RewardBadge label="Yulduzlar" value={stats.totalStars} assetKey="reward_star" tint="#FFF8D7" />
          <StatCard label="Profil" value={profiles.length} tint="#F7F0FF" assetKey="reward_badge" />
        </View>

        <AppCard color={palette.surface}>
          <Text style={{ color: palette.primaryDark, marginBottom: spacing.md, ...textStyles.caption }}>PROFIL TANLASH</Text>
          <Text style={{ color: palette.text, marginBottom: spacing.md, ...textStyles.cardTitle }}>Profil tanlash</Text>
          <ProfileSwitcher profiles={profiles} activeProfileId={activeProfileId} onSelect={switchProfile} />
        </AppCard>

        <AppCard color={palette.surfaceSoft}>
          <Text style={{ color: palette.primaryDark, marginBottom: spacing.md, ...textStyles.caption }}>YANGI PROFIL</Text>
          <Text style={{ color: palette.text, marginBottom: spacing.md, ...textStyles.cardTitle }}>Yangi profil qo'shish</Text>
          <TextInput
            value={newName}
            onChangeText={setNewName}
            placeholder="Masalan, Ali"
            style={{
              minHeight: 56,
              borderWidth: 1,
              borderColor: palette.border,
              borderRadius: radii.lg,
              paddingHorizontal: spacing.md,
              backgroundColor: palette.surface,
              color: palette.text,
            }}
          />
          <View style={{ marginTop: spacing.md }}>
            <AvatarSelector avatars={['mascot_sun', 'category_animals', 'category_fruits', 'category_alphabet']} selectedAvatar={selectedAvatar} onSelect={setSelectedAvatar} />
          </View>
          <AppButton
            label="Profilni saqlash"
            onPress={async () => {
              if (!newName.trim()) {
                return;
              }
              await createProfile(newName.trim(), selectedAvatar);
              setNewName('');
            }}
            style={{ marginTop: spacing.md }}
            icon={<AppIcon icon={UserPlus} size={16} color={palette.ink} />}
          />
        </AppCard>

        <AppCard color={palette.surface}>
          <Text style={{ color: palette.primaryDark, marginBottom: spacing.md, ...textStyles.caption }}>OVOZ VA YORDAM</Text>
          <Text style={{ color: palette.text, marginBottom: spacing.sm, ...textStyles.cardTitle }}>Ovoz va yordam</Text>
          <Text style={{ color: palette.textSoft, marginBottom: spacing.md, ...textStyles.bodySmall }}>
            So'zlar va harflar qurilmaning English ovozi bilan aytiladi. Internet kerak emas.
          </Text>
          <Row label="Ovoz yoqilgan">
            <Switch value={settings.soundEnabled} onValueChange={(value) => updateSettings({ soundEnabled: value })} />
          </Row>
          <View style={{ height: spacing.sm }} />
          <Row label="Musiqa yoqilgan">
            <Switch value={settings.musicEnabled} onValueChange={(value) => updateSettings({ musicEnabled: value })} />
          </Row>
          <View style={{ height: spacing.sm }} />
          <Row label="Boshlang'ich rejim">
            <Switch value={settings.beginnerMode} onValueChange={(value) => updateSettings({ beginnerMode: value })} />
          </Row>
        </AppCard>

        <AppCard color={palette.surface}>
          <Text style={{ color: palette.primaryDark, marginBottom: spacing.md, ...textStyles.caption }}>YORDAM DARAJASI</Text>
          <Text style={{ color: palette.text, marginBottom: spacing.md, ...textStyles.cardTitle }}>Yordam darajasi</Text>
          <View style={{ flexDirection: isCompact ? 'column' : 'row', gap: spacing.sm }}>
            {[
              { key: 'full', label: 'Tarjima' },
              { key: 'reduced', label: 'Kamroq hint' },
              { key: 'hidden', label: 'Faqat English' },
            ].map((item) => (
              <Pressable
                key={item.key}
                onPress={() => updateSettings({ translationMode: item.key as 'full' | 'reduced' | 'hidden' })}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  borderRadius: radii.lg,
                  backgroundColor: settings.translationMode === item.key ? palette.ink : palette.surfaceSoft,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: settings.translationMode === item.key ? 'rgba(217,178,111,0.22)' : palette.border,
                }}>
                <Text style={{ color: settings.translationMode === item.key ? '#FFFFFF' : palette.text, textAlign: 'center', ...textStyles.caption }}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        </AppCard>

        <AppCard color="#F8ECE8">
          <Text style={{ color: palette.danger, marginBottom: spacing.sm, ...textStyles.caption }}>XAVFLI BO'LIM</Text>
          <Text style={{ color: palette.danger, marginBottom: spacing.sm, ...textStyles.cardTitle }}>Diqqatli bo'lim</Text>
          <Text style={{ color: palette.textSoft, marginBottom: spacing.md, ...textStyles.bodySmall }}>
            Progressni tozalash barcha yulduzlar, tangalar, stickerlar va dars natijalarini o'chiradi.
          </Text>
          <AppButton label="Progressni tozalash" variant="ghost" onPress={resetProgress} icon={<AppIcon icon={Trash2} size={16} color={palette.text} />} />
        </AppCard>
      </View>
    </ScreenContainer>
  );
}
