import { DailyChallenge, LessonProgress, ParentDashboardSummary, RecentActivityEntry, StickerReward, UserStats, WeeklyMission } from '@/src/types/domain';
import { getCategories, getLessons, getVocabularyById, getVocabularyForLesson } from '@/src/utils/content';

function getDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function getWeekKey(date = new Date()) {
  const oneJan = new Date(date.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((date.getTime() - oneJan.getTime()) / 86400000);
  return `${date.getFullYear()}-W${Math.ceil((dayOfYear + oneJan.getDay() + 1) / 7)}`;
}

export function buildDailyChallenge(lessonProgress: Record<string, LessonProgress>): DailyChallenge {
  const lessons = getLessons();
  const index = new Date().getDate() % lessons.length;
  const lesson = lessons[index];
  const progress = lessonProgress[lesson.id];

  return {
    id: `daily-${getDateKey()}`,
    title: "Kunlik topshiriq",
    subtitle: `${lesson.title} darsini yakunlang`,
    lessonId: lesson.id,
    rewardStars: 2,
    rewardCoins: 12,
    completed: Boolean(progress?.completedLearn && progress?.lastPlayedAt?.startsWith(getDateKey())),
    dateKey: getDateKey(),
  };
}

export function buildWeeklyMissions(stats: UserStats, lessonProgress: Record<string, LessonProgress>): WeeklyMission[] {
  const weekKey = getWeekKey();
  const completedCategoryCount = getCategories().filter((category) =>
    getLessons().filter((lesson) => lesson.categoryId === category.id).every((lesson) => lessonProgress[lesson.id]?.completedLearn),
  ).length;

  return [
    {
      id: `${weekKey}-lessons`,
      title: '3 ta darsni tugatish',
      subtitle: "Hafta davomida uchta darsni yakunlang",
      type: 'lessons',
      target: 3,
      progress: Math.min(stats.totalLessonsCompleted, 3),
      completed: stats.totalLessonsCompleted >= 3,
    },
    {
      id: `${weekKey}-stars`,
      title: '20 yulduz yig\'ish',
      subtitle: "Yulduzlar bilan haftalik maqsadga erishing",
      type: 'stars',
      target: 20,
      progress: Math.min(stats.totalStars, 20),
      completed: stats.totalStars >= 20,
    },
    {
      id: `${weekKey}-category`,
      title: '1 bo\'limni to\'liq tugatish',
      subtitle: "Bir bo'limdagi barcha darslarni yoping",
      type: 'category',
      target: 1,
      progress: Math.min(completedCategoryCount, 1),
      completed: completedCategoryCount >= 1,
    },
    {
      id: `${weekKey}-correct`,
      title: '10 ta to\'g\'ri javob',
      subtitle: "O'yinlarda 10 ta to'g'ri javob bering",
      type: 'correct_answers',
      target: 10,
      progress: Math.min(stats.totalGamesCompleted * 3, 10),
      completed: stats.totalGamesCompleted * 3 >= 10,
    },
  ];
}

export function buildStickerCollection(stats: UserStats, unlockedIds: string[]): StickerReward[] {
  const stickers: StickerReward[] = [
    { id: 'sticker_star', title: 'Yulduzcha', assetKey: 'reward_star', unlocked: stats.totalStars >= 3 },
    { id: 'sticker_coin', title: 'Tangacha', assetKey: 'reward_coin', unlocked: stats.totalCoins >= 10 },
    { id: 'sticker_badge', title: 'G\'olib nishoni', assetKey: 'reward_badge', unlocked: stats.totalLessonsCompleted >= 2 },
    { id: 'sticker_animals', title: 'Hayvonlar olami', assetKey: 'category_animals', unlocked: unlockedIds.includes('sticker_animals') || stats.totalGamesCompleted >= 4 },
  ];

  return stickers.map((sticker) => ({
    ...sticker,
    unlocked: sticker.unlocked || unlockedIds.includes(sticker.id),
    unlockedAt: sticker.unlocked || unlockedIds.includes(sticker.id) ? new Date().toISOString() : undefined,
  }));
}

export function buildDashboardSummary(input: ParentDashboardSummary, recentActivity: RecentActivityEntry[], mostMissedWords: string[], averageAccuracy: number, streakDays: number): ParentDashboardSummary {
  return {
    ...input,
    averageAccuracy,
    mostMissedWords,
    recentActivity: recentActivity.slice(0, 5).map((item) => `${item.title}: ${item.subtitle}`),
    streakSummary: streakDays === 0 ? "Bugun hali mashq bo'lmadi" : `${streakDays} kunlik ketma-ket faollik`,
  };
}

export function buildRecentActivity(title: string, subtitle: string): RecentActivityEntry {
  return {
    id: `${Date.now()}-${title}`,
    title,
    subtitle,
    createdAt: new Date().toISOString(),
  };
}

export function getReviewLessonIdFromMistakes(mistakeWordIds: string[]) {
  const firstWordId = mistakeWordIds[0];
  const lesson = getLessons().find((item) => getVocabularyForLesson(item.id).some((word) => word.id === firstWordId));
  return lesson?.id ?? getLessons()[0]?.id;
}

export function getBossLessonIdsByCategory(categoryId: string) {
  return getLessons().filter((lesson) => lesson.categoryId === categoryId).map((lesson) => lesson.id);
}

export function getDifficultyLabel(progress?: LessonProgress) {
  if (!progress?.completedLearn) {
    return 'Oson';
  }
  if ((progress.completedGames ?? 0) < 2) {
    return "O'rta";
  }
  return 'Qiyin';
}

export function getMostMissedWordTitles(mistakeIds: string[]) {
  return mistakeIds.map((id) => getVocabularyById(id)?.englishWord ?? id);
}
