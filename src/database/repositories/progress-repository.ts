import { achievementsSeed } from '@/src/database/seeds/achievements-seed';
import { db } from '@/src/database/services/database';
import { Achievement, LessonProgress, ParentDashboardSummary, UserStats } from '@/src/types/domain';
import { getCategoryById, getLessonById, getLessons, getVocabularyForLesson } from '@/src/utils/content';

type ProgressRow = {
  lesson_id: string;
  best_stars: number;
  unlocked: number;
  completed_learn: number;
  completed_games: number;
  last_played_at: string | null;
  correct_answers: number;
  wrong_answers: number;
};

type StatsRow = {
  total_lessons_completed: number;
  total_words_learned: number;
  total_games_completed: number;
  total_stars: number;
  total_coins: number;
  total_play_sessions: number;
};

function ensureLessonRows() {
  getLessons().forEach((lesson) => {
    db.runSync('INSERT OR IGNORE INTO lesson_progress (lesson_id, unlocked) VALUES (?, ?)', [lesson.id, lesson.order === 1 ? 1 : 0]);
  });
}

export function getLessonProgressMap(): Record<string, LessonProgress> {
  ensureLessonRows();
  const rows = db.getAllSync<ProgressRow>('SELECT * FROM lesson_progress');

  return rows.reduce<Record<string, LessonProgress>>((accumulator, row) => {
    accumulator[row.lesson_id] = {
      lessonId: row.lesson_id,
      bestStars: row.best_stars,
      unlocked: Boolean(row.unlocked),
      completedLearn: Boolean(row.completed_learn),
      completedGames: row.completed_games,
      lastPlayedAt: row.last_played_at ?? undefined,
      correctAnswers: row.correct_answers,
      wrongAnswers: row.wrong_answers,
    };
    return accumulator;
  }, {});
}

function getLearningStreakDays() {
  const rows = db.getAllSync<{ played_at: string }>('SELECT DISTINCT substr(played_at, 1, 10) as played_at FROM game_sessions ORDER BY played_at DESC');

  if (rows.length === 0) {
    return 0;
  }

  let streak = 0;
  const cursor = new Date();

  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    const exists = rows.some((row) => row.played_at === key);

    if (!exists) {
      break;
    }

    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getUserStats(): UserStats {
  const row = db.getFirstSync<StatsRow>('SELECT * FROM user_progress WHERE id = 1');

  return {
    totalLessonsCompleted: row?.total_lessons_completed ?? 0,
    totalWordsLearned: row?.total_words_learned ?? 0,
    totalGamesCompleted: row?.total_games_completed ?? 0,
    totalStars: row?.total_stars ?? 0,
    totalCoins: row?.total_coins ?? 0,
    totalPlaySessions: row?.total_play_sessions ?? 0,
    streakDays: getLearningStreakDays(),
  };
}

export function getAchievements(): Achievement[] {
  achievementsSeed.forEach((achievement) => {
    db.runSync('INSERT OR IGNORE INTO achievements (id, title, description, icon_asset) VALUES (?, ?, ?, ?)', [
      achievement.id,
      achievement.title,
      achievement.description,
      achievement.iconAsset,
    ]);
  });

  return db.getAllSync<Achievement>('SELECT id, title, description, icon_asset as iconAsset, unlocked_at as unlockedAt FROM achievements');
}

function syncAchievements() {
  const stats = getUserStats();
  const now = new Date().toISOString();
  getAchievements();

  const unlockIf = (id: string, condition: boolean) => {
    if (condition) {
      db.runSync('UPDATE achievements SET unlocked_at = COALESCE(unlocked_at, ?) WHERE id = ?', [now, id]);
    }
  };

  unlockIf('first_steps', stats.totalLessonsCompleted >= 1);
  unlockIf('star_friend', stats.totalStars >= 10);
  unlockIf('coin_box', stats.totalCoins >= 30);
  unlockIf('daily_bloom', stats.streakDays >= 3);
}

function unlockNextLesson(lessonId: string) {
  const lesson = getLessonById(lessonId);

  if (!lesson) {
    return;
  }

  const nextLesson = getLessons()
    .filter((entry) => entry.categoryId === lesson.categoryId)
    .sort((left, right) => left.order - right.order)
    .find((entry) => entry.order === lesson.order + 1);

  if (nextLesson) {
    db.runSync('UPDATE lesson_progress SET unlocked = 1 WHERE lesson_id = ?', [nextLesson.id]);
  }
}

export function markLessonLearned(lessonId: string) {
  ensureLessonRows();
  const existing = db.getFirstSync<ProgressRow>('SELECT * FROM lesson_progress WHERE lesson_id = ?', [lessonId]);
  const lesson = getLessonById(lessonId);

  db.runSync('UPDATE lesson_progress SET completed_learn = 1, last_played_at = ?, unlocked = 1 WHERE lesson_id = ?', [
    new Date().toISOString(),
    lessonId,
  ]);

  if (existing && !existing.completed_learn && lesson) {
    db.runSync(
      'UPDATE user_progress SET total_lessons_completed = total_lessons_completed + 1, total_words_learned = total_words_learned + ? WHERE id = 1',
      [getVocabularyForLesson(lesson.id).length],
    );
  }

  unlockNextLesson(lessonId);
  syncAchievements();
}

export function upsertLessonGameProgress(args: { lessonId: string; stars: number; correctCount: number; wrongCount: number; playedAt: string }) {
  ensureLessonRows();
  const current = db.getFirstSync<ProgressRow>('SELECT * FROM lesson_progress WHERE lesson_id = ?', [args.lessonId]);

  db.runSync(
    `
      UPDATE lesson_progress
      SET best_stars = ?,
          completed_games = ?,
          last_played_at = ?,
          correct_answers = ?,
          wrong_answers = ?,
          unlocked = 1
      WHERE lesson_id = ?
    `,
    [
      Math.max(current?.best_stars ?? 0, args.stars),
      (current?.completed_games ?? 0) + 1,
      args.playedAt,
      (current?.correct_answers ?? 0) + args.correctCount,
      (current?.wrong_answers ?? 0) + args.wrongCount,
      args.lessonId,
    ],
  );

  unlockNextLesson(args.lessonId);
}

export function incrementGlobalStats(args: { stars: number; coins: number }) {
  db.runSync(
    'UPDATE user_progress SET total_games_completed = total_games_completed + 1, total_stars = total_stars + ?, total_coins = total_coins + ?, total_play_sessions = total_play_sessions + 1 WHERE id = 1',
    [args.stars, args.coins],
  );

  syncAchievements();
}

export function getParentDashboardSummary(): ParentDashboardSummary {
  const stats = getUserStats();
  const rows = db.getAllSync<{ category_id: string; avg_score: number }>('SELECT category_id, AVG(score) as avg_score FROM game_sessions GROUP BY category_id');
  const strongest = rows.slice().sort((left, right) => right.avg_score - left.avg_score)[0];
  const weakest = rows.slice().sort((left, right) => left.avg_score - right.avg_score)[0];

  return {
    strongestCategory: strongest ? getCategoryById(strongest.category_id)?.title ?? strongest.category_id : "Hali ma'lumot yo'q",
    weakestCategory: weakest ? getCategoryById(weakest.category_id)?.title ?? weakest.category_id : "Hali ma'lumot yo'q",
    totalLessonsCompleted: stats.totalLessonsCompleted,
    totalWordsLearned: stats.totalWordsLearned,
    totalPlaySessions: stats.totalPlaySessions,
    totalStars: stats.totalStars,
    totalCoins: stats.totalCoins,
    activitySummary:
      stats.totalPlaySessions === 0
        ? "Bola hali o'yin boshlamagan. Birinchi mashqni bugun sinab ko'ring."
        : `${stats.totalPlaySessions} ta o'yin sessiyasi bajarilgan, ${stats.totalWordsLearned} ta so'z ko'rilgan.`,
    averageAccuracy: 0,
    mostMissedWords: [],
    recentActivity: [],
    streakSummary: stats.streakDays === 0 ? "Bugun hali mashq yo'q" : `${stats.streakDays} kunlik ketma-ketlik`,
  };
}

export function resetAllProgress() {
  db.execSync(`
    DELETE FROM game_sessions;
    DELETE FROM achievements;
    DELETE FROM lesson_progress;
    UPDATE user_progress
    SET total_lessons_completed = 0,
        total_words_learned = 0,
        total_games_completed = 0,
        total_stars = 0,
        total_coins = 0,
        total_play_sessions = 0
    WHERE id = 1;
  `);

  ensureLessonRows();
  getAchievements();
}
