import { POSITIVE_MESSAGES, TRY_AGAIN_MESSAGES } from '@/src/constants/messages';

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function calculateStars(score: number) {
  if (score >= 90) return 3;
  if (score >= 65) return 2;
  if (score >= 40) return 1;
  return 0;
}

export function getFriendlyFeedback(score: number) {
  if (score >= 70) {
    return POSITIVE_MESSAGES[Math.floor(score) % POSITIVE_MESSAGES.length];
  }

  return TRY_AGAIN_MESSAGES[Math.floor(score) % TRY_AGAIN_MESSAGES.length];
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}
