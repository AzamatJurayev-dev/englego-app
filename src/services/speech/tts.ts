import * as Speech from 'expo-speech';
import { Voice, VoiceQuality } from 'expo-speech';

type SpeechState = {
  activeId: string | null;
  speaking: boolean;
};

const DEFAULT_LANGUAGE = 'en-US';
const listeners = new Set<(state: SpeechState) => void>();
let speechState: SpeechState = { activeId: null, speaking: false };
let preferredVoice: Voice | null | undefined;

function setSpeechState(next: SpeechState) {
  speechState = next;
  listeners.forEach((listener) => listener(speechState));
}

function scoreVoice(voice: Voice) {
  const name = voice.name.toLowerCase();
  let score = 0;

  if (voice.language.toLowerCase().startsWith('en')) {
    score += 50;
  }
  if (voice.language.toLowerCase().startsWith('en-us')) {
    score += 12;
  }
  if (voice.quality === VoiceQuality.Enhanced) {
    score += 10;
  }
  if (name.includes('child') || name.includes('kids')) {
    score += 14;
  }
  if (name.includes('clear') || name.includes('natural')) {
    score += 8;
  }
  if (name.includes('female') || name.includes('woman') || name.includes('samantha') || name.includes('ava')) {
    score += 4;
  }

  return score;
}

export async function getPreferredEnglishVoiceAsync() {
  if (preferredVoice !== undefined) {
    return preferredVoice;
  }

  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const englishVoices = voices.filter((voice) => voice.language.toLowerCase().startsWith('en'));
    preferredVoice = englishVoices.sort((left, right) => scoreVoice(right) - scoreVoice(left))[0] ?? null;
  } catch {
    preferredVoice = null;
  }

  return preferredVoice;
}

export function subscribeToSpeechState(listener: (state: SpeechState) => void) {
  listeners.add(listener);
  listener(speechState);

  return () => {
    listeners.delete(listener);
  };
}

export function getSpeechState() {
  return speechState;
}

export async function stopSpeech() {
  await Speech.stop();
  setSpeechState({ activeId: null, speaking: false });
}

export async function speakText(id: string, text: string) {
  const trimmed = text.trim();

  if (!trimmed) {
    return;
  }

  await Speech.stop();
  const voice = await getPreferredEnglishVoiceAsync();

  Speech.speak(trimmed, {
    language: voice?.language ?? DEFAULT_LANGUAGE,
    voice: voice?.identifier,
    pitch: 1.06,
    rate: 0.84,
    onStart: () => setSpeechState({ activeId: id, speaking: true }),
    onStopped: () => setSpeechState({ activeId: null, speaking: false }),
    onDone: () => setSpeechState({ activeId: null, speaking: false }),
    onError: () => setSpeechState({ activeId: null, speaking: false }),
  });
}
