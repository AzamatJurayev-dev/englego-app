import { VocabularyItem } from '@/src/types/domain';

export type GameCompletePayload = {
  correctCount: number;
  wrongCount: number;
  score: number;
  wrongItemIds?: string[];
  maxCombo?: number;
};

export type BaseGameProps = {
  items: VocabularyItem[];
  showTranslation: boolean;
  onComplete: (payload: GameCompletePayload) => void;
  onComboChange?: (combo: number) => void;
};
