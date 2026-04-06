export type CategoryId =
  | 'alphabet'
  | 'numbers'
  | 'colors'
  | 'animals'
  | 'fruits'
  | 'family'
  | 'school'
  | 'body';

export type GameType =
  | 'multiple_choice'
  | 'match_pairs'
  | 'memory_cards'
  | 'word_builder'
  | 'listen_and_choose'
  | 'drag_match'
  | 'boss_level'
  | 'mistake_review';

export type DifficultyLevel = 'boshlangich' | 'oson' | 'orta' | 'qiyin';
export type AssetKey = string;

export type Category = {
  id: CategoryId;
  title: string;
  subtitle: string;
  accentColor: string;
  coverAsset: AssetKey;
};

export type Lesson = {
  id: string;
  categoryId: CategoryId;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  thumbnailAsset: AssetKey;
  vocabularyIds: string[];
  order: number;
  recommendedGameTypes: GameType[];
};

export type VocabularyItem = {
  id: string;
  categoryId: CategoryId;
  lessonId: string;
  englishWord: string;
  uzbekTranslation: string;
  image: AssetKey;
  audio?: AssetKey;
  difficulty: number;
  tags: string[];
};

export type GameConfig = {
  id: string;
  title: string;
  description: string;
  gameType: GameType;
  lessonId: string;
  questionCount: number;
  rewardCoins: number;
  hintMode: 'full' | 'reduced' | 'minimal';
};

export type LessonProgress = {
  lessonId: string;
  bestStars: number;
  unlocked: boolean;
  completedLearn: boolean;
  completedGames: number;
  lastPlayedAt?: string;
  correctAnswers: number;
  wrongAnswers: number;
};

export type UserSettings = {
  soundEnabled: boolean;
  musicEnabled: boolean;
  beginnerMode: boolean;
  childName: string;
  translationMode: 'full' | 'reduced' | 'hidden';
};

export type UserStats = {
  totalLessonsCompleted: number;
  totalWordsLearned: number;
  totalGamesCompleted: number;
  totalStars: number;
  totalCoins: number;
  totalPlaySessions: number;
  streakDays: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  iconAsset: AssetKey;
  unlockedAt?: string;
};

export type GameSessionResult = {
  id: string;
  lessonId: string;
  categoryId: CategoryId;
  gameType: GameType;
  score: number;
  stars: number;
  coins: number;
  correctCount: number;
  wrongCount: number;
  playedAt: string;
  feedbackMessage: string;
  maxCombo?: number;
  wrongItemIds?: string[];
};

export type ParentDashboardSummary = {
  strongestCategory: string;
  weakestCategory: string;
  totalLessonsCompleted: number;
  totalWordsLearned: number;
  totalPlaySessions: number;
  totalStars: number;
  totalCoins: number;
  activitySummary: string;
  averageAccuracy: number;
  mostMissedWords: string[];
  recentActivity: string[];
  streakSummary: string;
};

export type ChildProfile = {
  id: string;
  name: string;
  avatarAsset: AssetKey;
  unlockedAvatarAssets: AssetKey[];
  createdAt: string;
};

export type DailyChallenge = {
  id: string;
  title: string;
  subtitle: string;
  lessonId: string;
  rewardStars: number;
  rewardCoins: number;
  completed: boolean;
  dateKey: string;
};

export type WeeklyMissionType = 'lessons' | 'stars' | 'category' | 'correct_answers';

export type WeeklyMission = {
  id: string;
  title: string;
  subtitle: string;
  type: WeeklyMissionType;
  target: number;
  progress: number;
  completed: boolean;
};

export type MistakeEntry = {
  vocabularyId: string;
  wrongCount: number;
  lastWrongAt: string;
};

export type StickerReward = {
  id: string;
  title: string;
  assetKey: AssetKey;
  unlocked: boolean;
  unlockedAt?: string;
};

export type RecentActivityEntry = {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
};
