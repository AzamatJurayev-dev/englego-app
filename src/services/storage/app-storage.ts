import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChildProfile, MistakeEntry, RecentActivityEntry, StickerReward, UserSettings } from '@/src/types/domain';

const ONBOARDING_KEY = 'englego.onboardingCompleted';
const SETTINGS_KEY = 'englego.settings';
const PROFILES_KEY = 'englego.profiles';
const ACTIVE_PROFILE_KEY = 'englego.activeProfileId';
const MISTAKES_KEY = 'englego.mistakes';
const STICKERS_KEY = 'englego.stickers';
const ACTIVITIES_KEY = 'englego.activities';

export const defaultSettings: UserSettings = {
  soundEnabled: true,
  musicEnabled: true,
  beginnerMode: true,
  childName: "O'quvchi",
  translationMode: 'full',
};

export const defaultProfiles: ChildProfile[] = [
  {
    id: 'profile-1',
    name: "O'quvchi",
    avatarAsset: 'mascot_sun',
    unlockedAvatarAssets: ['mascot_sun', 'category_animals', 'category_fruits'],
    createdAt: new Date().toISOString(),
  },
];

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const value = await AsyncStorage.getItem(key);

  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function getOnboardingCompleted() {
  const value = await AsyncStorage.getItem(ONBOARDING_KEY);
  return value === 'true';
}

export async function setOnboardingCompleted(value: boolean) {
  await AsyncStorage.setItem(ONBOARDING_KEY, value ? 'true' : 'false');
}

export async function getStoredSettings(): Promise<UserSettings> {
  const value = await AsyncStorage.getItem(SETTINGS_KEY);

  if (!value) {
    return defaultSettings;
  }

  try {
    return { ...defaultSettings, ...(JSON.parse(value) as Partial<UserSettings>) };
  } catch {
    return defaultSettings;
  }
}

export async function saveStoredSettings(settings: UserSettings) {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export async function getProfiles(): Promise<ChildProfile[]> {
  return readJson(PROFILES_KEY, defaultProfiles);
}

export async function saveProfiles(profiles: ChildProfile[]) {
  await AsyncStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export async function getActiveProfileId(): Promise<string> {
  const profiles = await getProfiles();
  const saved = await AsyncStorage.getItem(ACTIVE_PROFILE_KEY);
  return saved ?? profiles[0]?.id ?? 'profile-1';
}

export async function setActiveProfileId(profileId: string) {
  await AsyncStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
}

export async function getMistakes(): Promise<MistakeEntry[]> {
  return readJson(MISTAKES_KEY, []);
}

export async function saveMistakes(mistakes: MistakeEntry[]) {
  await AsyncStorage.setItem(MISTAKES_KEY, JSON.stringify(mistakes));
}

export async function getStickers(): Promise<StickerReward[]> {
  return readJson(STICKERS_KEY, [
    { id: 'sticker_star', title: 'Yulduzcha', assetKey: 'reward_star', unlocked: false },
    { id: 'sticker_coin', title: 'Tangacha', assetKey: 'reward_coin', unlocked: false },
    { id: 'sticker_badge', title: 'Qahramon', assetKey: 'reward_badge', unlocked: false },
    { id: 'sticker_animals', title: 'Hayvonlar olami', assetKey: 'category_animals', unlocked: false },
  ]);
}

export async function saveStickers(stickers: StickerReward[]) {
  await AsyncStorage.setItem(STICKERS_KEY, JSON.stringify(stickers));
}

export async function getActivities(): Promise<RecentActivityEntry[]> {
  return readJson(ACTIVITIES_KEY, []);
}

export async function saveActivities(activities: RecentActivityEntry[]) {
  await AsyncStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities));
}

export async function clearSimpleStorage() {
  await AsyncStorage.multiRemove([ONBOARDING_KEY, SETTINGS_KEY, PROFILES_KEY, ACTIVE_PROFILE_KEY, MISTAKES_KEY, STICKERS_KEY, ACTIVITIES_KEY]);
}
