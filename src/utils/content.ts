import { categories, lessons, vocabulary } from '@/src/data/json/content';
import { getGameConfigsForLesson } from '@/src/data/json/game-configs';
import { Category, Lesson, VocabularyItem } from '@/src/types/domain';

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryById(categoryId: string) {
  return categories.find((category) => category.id === categoryId);
}

export function getLessonsByCategory(categoryId: string): Lesson[] {
  return lessons.filter((lesson) => lesson.categoryId === categoryId).sort((left, right) => left.order - right.order);
}

export function getLessonById(lessonId: string) {
  return lessons.find((lesson) => lesson.id === lessonId);
}

export function getVocabularyForLesson(lessonId: string): VocabularyItem[] {
  return vocabulary.filter((item) => item.lessonId === lessonId);
}

export function getVocabularyById(vocabularyId: string) {
  return vocabulary.find((item) => item.id === vocabularyId);
}

export function getVocabularyForCategory(categoryId: string): VocabularyItem[] {
  return vocabulary.filter((item) => item.categoryId === categoryId);
}

export function getCategoryLessonCount(categoryId: string) {
  return lessons.filter((lesson) => lesson.categoryId === categoryId).length;
}

export function getGameConfigs(lessonId: string) {
  return getGameConfigsForLesson(lessonId);
}

export function getLessons(): Lesson[] {
  return lessons;
}

export function getVocabulary(): VocabularyItem[] {
  return vocabulary;
}
