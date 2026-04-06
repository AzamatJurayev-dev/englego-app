type LessonProgressRow = {
  lesson_id: string;
  best_stars: number;
  unlocked: number;
  completed_learn: number;
  completed_games: number;
  last_played_at: string | null;
  correct_answers: number;
  wrong_answers: number;
};

type GameSessionRow = {
  id: string;
  lesson_id: string;
  category_id: string;
  game_type: string;
  score: number;
  stars: number;
  coins: number;
  correct_count: number;
  wrong_count: number;
  played_at: string;
};

type UserProgressRow = {
  id: number;
  total_lessons_completed: number;
  total_words_learned: number;
  total_games_completed: number;
  total_stars: number;
  total_coins: number;
  total_play_sessions: number;
};

type AchievementRow = {
  id: string;
  title: string;
  description: string;
  icon_asset: string;
  unlocked_at: string | null;
};

type WebDbShape = {
  lesson_progress: LessonProgressRow[];
  game_sessions: GameSessionRow[];
  user_progress: UserProgressRow;
  achievements: AchievementRow[];
};

const STORAGE_KEY = 'englego.web.database';

const initialState: WebDbShape = {
  lesson_progress: [],
  game_sessions: [],
  user_progress: {
    id: 1,
    total_lessons_completed: 0,
    total_words_learned: 0,
    total_games_completed: 0,
    total_stars: 0,
    total_coins: 0,
    total_play_sessions: 0,
  },
  achievements: [],
};

function loadState(): WebDbShape {
  if (typeof localStorage === 'undefined') {
    return structuredClone(initialState);
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return structuredClone(initialState);
  }

  try {
    return { ...structuredClone(initialState), ...(JSON.parse(raw) as Partial<WebDbShape>) };
  } catch {
    return structuredClone(initialState);
  }
}

let state = loadState();

function persist() {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

function normalizeWhitespace(input: string) {
  return input.replace(/\s+/g, ' ').trim();
}

export const db = {
  execSync(sql: string) {
    const normalized = normalizeWhitespace(sql);

    if (normalized.includes('DELETE FROM game_sessions')) {
      state = structuredClone(initialState);
      persist();
    }
  },
  runSync(sql: string, params: unknown[] = []) {
    const normalized = normalizeWhitespace(sql);

    if (normalized.startsWith('INSERT OR IGNORE INTO lesson_progress')) {
      const [lessonId, unlocked] = params as [string, number];
      if (!state.lesson_progress.some((row) => row.lesson_id === lessonId)) {
        state.lesson_progress.push({
          lesson_id: lessonId,
          best_stars: 0,
          unlocked,
          completed_learn: 0,
          completed_games: 0,
          last_played_at: null,
          correct_answers: 0,
          wrong_answers: 0,
        });
        persist();
      }
      return;
    }

    if (normalized.startsWith('INSERT OR IGNORE INTO achievements')) {
      const [id, title, description, iconAsset] = params as [string, string, string, string];
      if (!state.achievements.some((row) => row.id === id)) {
        state.achievements.push({ id, title, description, icon_asset: iconAsset, unlocked_at: null });
        persist();
      }
      return;
    }

    if (normalized.startsWith('UPDATE achievements SET unlocked_at = COALESCE')) {
      const [timestamp, id] = params as [string, string];
      const row = state.achievements.find((entry) => entry.id === id);
      if (row && !row.unlocked_at) {
        row.unlocked_at = timestamp;
        persist();
      }
      return;
    }

    if (normalized.startsWith('UPDATE lesson_progress SET unlocked = 1 WHERE lesson_id =')) {
      const [lessonId] = params as [string];
      const row = state.lesson_progress.find((entry) => entry.lesson_id === lessonId);
      if (row) {
        row.unlocked = 1;
        persist();
      }
      return;
    }

    if (normalized.startsWith('UPDATE lesson_progress SET completed_learn = 1')) {
      const [timestamp, lessonId] = params as [string, string];
      const row = state.lesson_progress.find((entry) => entry.lesson_id === lessonId);
      if (row) {
        row.completed_learn = 1;
        row.last_played_at = timestamp;
        row.unlocked = 1;
        persist();
      }
      return;
    }

    if (normalized.startsWith('UPDATE user_progress SET total_lessons_completed = total_lessons_completed + 1')) {
      const [words] = params as [number];
      state.user_progress.total_lessons_completed += 1;
      state.user_progress.total_words_learned += words;
      persist();
      return;
    }

    if (normalized.startsWith('UPDATE lesson_progress SET best_stars =')) {
      const [bestStars, completedGames, playedAt, correctAnswers, wrongAnswers, lessonId] = params as [
        number,
        number,
        string,
        number,
        number,
        string,
      ];
      const row = state.lesson_progress.find((entry) => entry.lesson_id === lessonId);
      if (row) {
        row.best_stars = bestStars;
        row.completed_games = completedGames;
        row.last_played_at = playedAt;
        row.correct_answers = correctAnswers;
        row.wrong_answers = wrongAnswers;
        row.unlocked = 1;
        persist();
      }
      return;
    }

    if (normalized.startsWith('UPDATE user_progress SET total_games_completed = total_games_completed + 1')) {
      const [stars, coins] = params as [number, number];
      state.user_progress.total_games_completed += 1;
      state.user_progress.total_stars += stars;
      state.user_progress.total_coins += coins;
      state.user_progress.total_play_sessions += 1;
      persist();
      return;
    }

    if (normalized.startsWith('INSERT INTO game_sessions')) {
      const [id, lessonId, categoryId, gameType, score, stars, coins, correctCount, wrongCount, playedAt] = params as [
        string,
        string,
        string,
        string,
        number,
        number,
        number,
        number,
        number,
        string,
      ];
      state.game_sessions.push({
        id,
        lesson_id: lessonId,
        category_id: categoryId,
        game_type: gameType,
        score,
        stars,
        coins,
        correct_count: correctCount,
        wrong_count: wrongCount,
        played_at: playedAt,
      });
      persist();
    }
  },
  getAllSync<T>(sql: string) {
    const normalized = normalizeWhitespace(sql);

    if (normalized === 'SELECT * FROM lesson_progress') {
      return state.lesson_progress as T[];
    }

    if (normalized.includes('FROM achievements')) {
      return state.achievements.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        iconAsset: row.icon_asset,
        unlockedAt: row.unlocked_at ?? undefined,
      })) as T[];
    }

    if (normalized.includes('SELECT DISTINCT substr(played_at, 1, 10) as played_at FROM game_sessions')) {
      const unique = [...new Set(state.game_sessions.map((row) => row.played_at.slice(0, 10)))].sort().reverse();
      return unique.map((played_at) => ({ played_at })) as T[];
    }

    if (normalized.includes('SELECT category_id, AVG(score) as avg_score FROM game_sessions GROUP BY category_id')) {
      const grouped = state.game_sessions.reduce<Record<string, number[]>>((accumulator, row) => {
        accumulator[row.category_id] = accumulator[row.category_id] ?? [];
        accumulator[row.category_id].push(row.score);
        return accumulator;
      }, {});

      return Object.entries(grouped).map(([category_id, scores]) => ({
        category_id,
        avg_score: scores.reduce((sum, score) => sum + score, 0) / scores.length,
      })) as T[];
    }

    return [] as T[];
  },
  getFirstSync<T>(sql: string, params: unknown[] = []) {
    const normalized = normalizeWhitespace(sql);

    if (normalized === 'SELECT * FROM user_progress WHERE id = 1') {
      return state.user_progress as T;
    }

    if (normalized.startsWith('SELECT * FROM lesson_progress WHERE lesson_id = ?')) {
      const [lessonId] = params as [string];
      return (state.lesson_progress.find((row) => row.lesson_id === lessonId) ?? null) as T;
    }

    return null as T;
  },
};

export function initializeDatabase() {
  state = loadState();
  persist();
}
