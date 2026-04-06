import { create } from 'zustand';
import { getAchievements, getLessonProgressMap, getParentDashboardSummary, getUserStats, markLessonLearned, resetAllProgress } from '@/src/database/repositories/progress-repository';
import { saveGameSession } from '@/src/database/repositories/session-repository';
import { initializeDatabase } from '@/src/database/services/database';
import {
  clearSimpleStorage,
  defaultProfiles,
  defaultSettings,
  getActiveProfileId,
  getActivities,
  getMistakes,
  getOnboardingCompleted,
  getProfiles,
  getStickers,
  getStoredSettings,
  saveActivities,
  saveMistakes,
  saveProfiles,
  saveStickers,
  saveStoredSettings,
  setActiveProfileId,
  setOnboardingCompleted,
} from '@/src/services/storage/app-storage';
import {
  ChildProfile,
  DailyChallenge,
  GameSessionResult,
  LessonProgress,
  MistakeEntry,
  ParentDashboardSummary,
  RecentActivityEntry,
  StickerReward,
  UserSettings,
  UserStats,
  WeeklyMission,
} from '@/src/types/domain';
import { getVocabularyById } from '@/src/utils/content';
import { buildDailyChallenge, buildDashboardSummary, buildRecentActivity, buildStickerCollection, buildWeeklyMissions } from '@/src/utils/progression';

type BootState = 'idle' | 'loading' | 'ready' | 'error';

type AppStore = {
  bootState: BootState;
  onboardingCompleted: boolean;
  settings: UserSettings;
  lessonProgress: Record<string, LessonProgress>;
  stats: UserStats;
  achievements: ReturnType<typeof getAchievements>;
  parentDashboard: ParentDashboardSummary;
  lastSessionResult?: GameSessionResult;
  profiles: ChildProfile[];
  activeProfileId: string;
  dailyChallenge?: DailyChallenge;
  weeklyMissions: WeeklyMission[];
  mistakeEntries: MistakeEntry[];
  stickerCollection: StickerReward[];
  recentActivity: RecentActivityEntry[];
  currentCombo: number;
  maxCombo: number;
  initializeApp: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
  updateSettings: (patch: Partial<UserSettings>) => Promise<void>;
  markLessonLearnComplete: (lessonId: string) => Promise<void>;
  completeGameSession: (result: GameSessionResult) => Promise<void>;
  resetProgress: () => Promise<void>;
  refreshSnapshot: () => Promise<void>;
  createProfile: (name: string, avatarAsset: string) => Promise<void>;
  switchProfile: (profileId: string) => Promise<void>;
  updateCurrentCombo: (combo: number) => void;
};

const initialStats: UserStats = {
  totalLessonsCompleted: 0,
  totalWordsLearned: 0,
  totalGamesCompleted: 0,
  totalStars: 0,
  totalCoins: 0,
  totalPlaySessions: 0,
  streakDays: 0,
};

const initialDashboard: ParentDashboardSummary = {
  strongestCategory: "Hali ma'lumot yo'q",
  weakestCategory: "Hali ma'lumot yo'q",
  totalLessonsCompleted: 0,
  totalWordsLearned: 0,
  totalPlaySessions: 0,
  totalStars: 0,
  totalCoins: 0,
  activitySummary: "Mashqlar boshlanganidan keyin hisobot shu yerda ko'rinadi.",
  averageAccuracy: 0,
  mostMissedWords: [],
  recentActivity: [],
  streakSummary: '',
};

function mergeMistakes(existing: MistakeEntry[], wrongItemIds: string[]) {
  const map = new Map(existing.map((item) => [item.vocabularyId, item]));
  wrongItemIds.forEach((id) => {
    const current = map.get(id);
    map.set(id, {
      vocabularyId: id,
      wrongCount: (current?.wrongCount ?? 0) + 1,
      lastWrongAt: new Date().toISOString(),
    });
  });
  return [...map.values()].sort((left, right) => right.wrongCount - left.wrongCount);
}

export const useAppStore = create<AppStore>((set, get) => ({
  bootState: 'idle',
  onboardingCompleted: false,
  settings: defaultSettings,
  lessonProgress: {},
  stats: initialStats,
  achievements: [],
  parentDashboard: initialDashboard,
  lastSessionResult: undefined,
  profiles: defaultProfiles,
  activeProfileId: defaultProfiles[0].id,
  dailyChallenge: undefined,
  weeklyMissions: [],
  mistakeEntries: [],
  stickerCollection: [],
  recentActivity: [],
  currentCombo: 0,
  maxCombo: 0,
  initializeApp: async () => {
    set({ bootState: 'loading' });
    try {
      initializeDatabase();
      const [onboardingCompleted, settings, profiles, activeProfileId] = await Promise.all([
        getOnboardingCompleted(),
        getStoredSettings(),
        getProfiles(),
        getActiveProfileId(),
      ]);

      const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? profiles[0] ?? defaultProfiles[0];

      set({
        bootState: 'ready',
        onboardingCompleted,
        settings: { ...settings, childName: activeProfile.name },
        profiles,
        activeProfileId: activeProfile.id,
      });

      await get().refreshSnapshot();
    } catch (error) {
      console.warn('Englego init error', error);
      set({ bootState: 'error' });
    }
  },
  refreshSnapshot: async () => {
    const lessonProgress = getLessonProgressMap();
    const stats = getUserStats();
    const achievements = getAchievements();
    const baseDashboard = getParentDashboardSummary();
    const [mistakeEntries, stickers, recentActivity] = await Promise.all([getMistakes(), getStickers(), getActivities()]);
    const dailyChallenge = buildDailyChallenge(lessonProgress);
    const weeklyMissions = buildWeeklyMissions(stats, lessonProgress);
    const topMistakes = mistakeEntries.slice(0, 5).map((entry) => getVocabularyById(entry.vocabularyId)?.englishWord ?? entry.vocabularyId);
    const averageAccuracy = stats.totalGamesCompleted === 0 ? 0 : Math.round((stats.totalStars / Math.max(stats.totalGamesCompleted * 3, 1)) * 100);

    set({
      lessonProgress,
      stats,
      achievements,
      dailyChallenge,
      weeklyMissions,
      mistakeEntries,
      stickerCollection: buildStickerCollection(stats, stickers.filter((item) => item.unlocked).map((item) => item.id)),
      recentActivity,
      parentDashboard: buildDashboardSummary(baseDashboard, recentActivity, topMistakes, averageAccuracy, stats.streakDays),
    });
  },
  completeOnboarding: async () => {
    await setOnboardingCompleted(true);
    set({ onboardingCompleted: true });
  },
  updateSettings: async (patch) => {
    const next = { ...get().settings, ...patch };
    await saveStoredSettings(next);
    set({ settings: next });
  },
  markLessonLearnComplete: async (lessonId) => {
    markLessonLearned(lessonId);
    const activity = buildRecentActivity('Dars tugatildi', getVocabularyById(get().mistakeEntries[0]?.vocabularyId ?? '')?.englishWord ?? lessonId);
    const activities = [activity, ...get().recentActivity].slice(0, 12);
    await saveActivities(activities);
    await get().refreshSnapshot();
  },
  completeGameSession: async (result) => {
    saveGameSession(result);
    const updatedMistakes = mergeMistakes(get().mistakeEntries, result.wrongItemIds ?? []);
    const unlockedStickers = buildStickerCollection(getUserStats(), get().stickerCollection.filter((item) => item.unlocked).map((item) => item.id));
    const activities = [buildRecentActivity("O'yin yakunlandi", `${result.feedbackMessage} • ${result.score}%`), ...get().recentActivity].slice(0, 12);

    await Promise.all([saveMistakes(updatedMistakes), saveStickers(unlockedStickers), saveActivities(activities)]);

    set({
      lastSessionResult: result,
      currentCombo: 0,
      maxCombo: result.maxCombo ?? 0,
    });
    await get().refreshSnapshot();
  },
  resetProgress: async () => {
    resetAllProgress();
    await clearSimpleStorage();
    set({
      onboardingCompleted: false,
      settings: defaultSettings,
      lastSessionResult: undefined,
      profiles: defaultProfiles,
      activeProfileId: defaultProfiles[0].id,
      currentCombo: 0,
      maxCombo: 0,
    });
    await get().refreshSnapshot();
  },
  createProfile: async (name, avatarAsset) => {
    const profiles = [
      ...get().profiles,
      {
        id: `profile-${Date.now()}`,
        name,
        avatarAsset,
        unlockedAvatarAssets: ['mascot_sun', avatarAsset],
        createdAt: new Date().toISOString(),
      },
    ];
    await saveProfiles(profiles);
    set({ profiles });
  },
  switchProfile: async (profileId) => {
    const profile = get().profiles.find((item) => item.id === profileId);
    if (!profile) {
      return;
    }

    await Promise.all([setActiveProfileId(profileId), saveStoredSettings({ ...get().settings, childName: profile.name })]);
    set({ activeProfileId: profileId, settings: { ...get().settings, childName: profile.name } });
  },
  updateCurrentCombo: (combo) => {
    set((state) => ({ currentCombo: combo, maxCombo: Math.max(state.maxCombo, combo) }));
  },
}));
