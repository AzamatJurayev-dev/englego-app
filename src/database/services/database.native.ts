import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('englego.db');

export function initializeDatabase() {
  db.execSync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS lesson_progress (
      lesson_id TEXT PRIMARY KEY NOT NULL,
      best_stars INTEGER NOT NULL DEFAULT 0,
      unlocked INTEGER NOT NULL DEFAULT 0,
      completed_learn INTEGER NOT NULL DEFAULT 0,
      completed_games INTEGER NOT NULL DEFAULT 0,
      last_played_at TEXT,
      correct_answers INTEGER NOT NULL DEFAULT 0,
      wrong_answers INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS game_sessions (
      id TEXT PRIMARY KEY NOT NULL,
      lesson_id TEXT NOT NULL,
      category_id TEXT NOT NULL,
      game_type TEXT NOT NULL,
      score INTEGER NOT NULL,
      stars INTEGER NOT NULL,
      coins INTEGER NOT NULL,
      correct_count INTEGER NOT NULL,
      wrong_count INTEGER NOT NULL,
      played_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS user_progress (
      id INTEGER PRIMARY KEY NOT NULL CHECK (id = 1),
      total_lessons_completed INTEGER NOT NULL DEFAULT 0,
      total_words_learned INTEGER NOT NULL DEFAULT 0,
      total_games_completed INTEGER NOT NULL DEFAULT 0,
      total_stars INTEGER NOT NULL DEFAULT 0,
      total_coins INTEGER NOT NULL DEFAULT 0,
      total_play_sessions INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon_asset TEXT NOT NULL,
      unlocked_at TEXT
    );
    INSERT OR IGNORE INTO user_progress (id) VALUES (1);
  `);
}
