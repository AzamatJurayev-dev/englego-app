import { incrementGlobalStats, upsertLessonGameProgress } from '@/src/database/repositories/progress-repository';
import { db } from '@/src/database/services/database';
import { GameSessionResult } from '@/src/types/domain';

export function saveGameSession(result: GameSessionResult) {
  db.runSync(
    `
      INSERT INTO game_sessions (
        id,
        lesson_id,
        category_id,
        game_type,
        score,
        stars,
        coins,
        correct_count,
        wrong_count,
        played_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      result.id,
      result.lessonId,
      result.categoryId,
      result.gameType,
      result.score,
      result.stars,
      result.coins,
      result.correctCount,
      result.wrongCount,
      result.playedAt,
    ],
  );

  upsertLessonGameProgress({
    lessonId: result.lessonId,
    stars: result.stars,
    correctCount: result.correctCount,
    wrongCount: result.wrongCount,
    playedAt: result.playedAt,
  });

  incrementGlobalStats({ stars: result.stars, coins: result.coins });
}
