import { lessons } from '@/src/data/json/content';
import { GameConfig, GameType } from '@/src/types/domain';

const gameTitles: Record<GameType, { title: string; description: string }> = {
  multiple_choice: { title: 'Rasmli test', description: 'To‘g‘ri inglizcha so‘zni tanlang' },
  match_pairs: { title: 'Juftini top', description: 'So‘z va rasmni moslang' },
  memory_cards: { title: 'Xotira kartalari', description: 'Tez orada qo‘shiladi' },
  word_builder: { title: 'So‘zni tering', description: 'Harflardan so‘z yasang' },
  listen_and_choose: { title: 'Eshitib tanlang', description: 'Audio bo‘lsa keyinroq yoqiladi' },
  drag_match: { title: 'Sudrab moslash', description: 'So‘zni rasmga olib boring' },
  boss_level: { title: 'Boss sinov', description: 'Aralash katta sinov' },
  mistake_review: { title: 'Qayta mashq', description: 'Oldingi xatolar bilan ishlang' },
};

export function getGameConfigsForLesson(lessonId: string): GameConfig[] {
  const lesson = lessons.find((entry) => entry.id === lessonId);

  if (!lesson) {
    return [];
  }

  const gameTypes: GameType[] = lesson.recommendedGameTypes.includes('drag_match')
    ? lesson.recommendedGameTypes
    : [...lesson.recommendedGameTypes, 'drag_match'];

  return gameTypes.map((gameType, index) => ({
    id: `${lessonId}_${gameType}`,
    gameType,
    lessonId,
    title: gameTitles[gameType].title,
    description: gameTitles[gameType].description,
    questionCount: Math.min(lesson.vocabularyIds.length, gameType === 'match_pairs' ? 4 : 5),
    rewardCoins: gameType === 'word_builder' ? 10 : 8,
    hintMode: index === 0 ? 'full' : 'reduced',
  }));
}
