import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, radii, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { getSpeechState, speakText, stopSpeech, subscribeToSpeechState } from '@/src/services/speech/tts';
import { Pause, Volume2, Waves } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

type Props = {
  speechId: string;
  text: string;
  soundEnabled?: boolean;
  word?: string;
  variant?: 'full' | 'card';
};

export function AudioButton({ speechId, text, soundEnabled = true, word, variant = 'full' }: Props) {
  const [isSpeaking, setIsSpeaking] = useState(() => {
    const state = getSpeechState();
    return state.activeId === speechId && state.speaking;
  });

  useEffect(() => {
    return subscribeToSpeechState((state) => {
      setIsSpeaking(state.activeId === speechId && state.speaking);
    });
  }, [speechId]);

  const canPlay = soundEnabled && Boolean(text.trim());

  const handlePress = async () => {
    if (!canPlay) {
      return;
    }

    if (isSpeaking) {
      await stopSpeech();
      return;
    }

    await speakText(speechId, text);
  };

  if (variant === 'card') {
    return (
      <Pressable
        disabled={!canPlay}
        onPress={() => void handlePress()}
        style={({ pressed }) => ({
          width: 62,
          height: 62,
          borderRadius: 22,
          backgroundColor: canPlay ? (isSpeaking ? '#D8FBF6' : '#FFF4C9') : '#F2EEE8',
          borderWidth: 2,
          borderColor: canPlay ? (isSpeaking ? '#63CFC1' : '#F4CB57') : palette.borderSoft,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.92 : 1,
          ...shadows.soft,
        })}>
        <View
          style={{
            position: 'absolute',
            width: 44,
            height: 44,
            borderRadius: 16,
            backgroundColor: canPlay ? (isSpeaking ? '#3FB6AE' : '#FFD166') : '#DDD7CF',
            transform: [{ rotate: isSpeaking ? '-8deg' : '-4deg' }],
          }}
        />
        {isSpeaking ? (
          <>
            <View
              style={{
                position: 'absolute',
                width: 54,
                height: 54,
                borderRadius: 20,
                borderWidth: 2,
                borderColor: '#7DDED3',
              }}
            />
            <AppIcon icon={Pause} size={16} color="#1F6E68" />
          </>
        ) : (
          <AppIcon icon={Volume2} size={18} color={canPlay ? '#8A5A00' : palette.textMuted} />
        )}
      </Pressable>
    );
  }

  const title = !soundEnabled ? "Ovoz sozlamalarda o'chirilgan" : isSpeaking ? `${word ?? "So'z"} aytilyapti` : 'Talaffuzni eshitish';
  const subtitle = !soundEnabled
    ? "Sozlamadan sound'ni yoqing"
    : isSpeaking
      ? "Speaker tugmasi bilan to'xtatishingiz mumkin"
      : "Qurilmaning English ovozi bilan aytiladi";

  return (
    <Pressable
      disabled={!canPlay}
      onPress={() => void handlePress()}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.md,
        borderRadius: 28,
        paddingVertical: 15,
        paddingHorizontal: 16,
        backgroundColor: canPlay ? (isSpeaking ? '#ECFCF9' : '#FFF8E6') : '#F2EEE8',
        borderWidth: 1.5,
        borderColor: canPlay ? (isSpeaking ? '#9DE4D7' : '#FFD98A') : palette.borderSoft,
        opacity: pressed ? 0.95 : 1,
        ...shadows.soft,
      })}>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 16,
          backgroundColor: canPlay ? (isSpeaking ? '#DDF8F3' : '#FFF1BC') : '#ECE7E1',
          opacity: 0.8,
        }}
      />
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 18,
          backgroundColor: canPlay ? (isSpeaking ? '#CFF6F0' : '#FFF1BE') : '#E7E1DA',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1.5,
          borderColor: canPlay ? (isSpeaking ? '#87DDD0' : '#FFD166') : palette.borderSoft,
          transform: [{ rotate: isSpeaking ? '-6deg' : '-3deg' }],
        }}>
        <View
          style={{
            position: 'absolute',
            width: 34,
            height: 34,
            borderRadius: 12,
            backgroundColor: canPlay ? (isSpeaking ? palette.secondary : palette.accent) : '#CDC5BC',
          }}
        />
        <AppIcon icon={isSpeaking ? Pause : Volume2} size={16} color="#FFFFFF" />
      </View>
      <View style={{ flex: 1, paddingRight: 4 }}>
        <Text style={{ color: canPlay ? (isSpeaking ? '#26847C' : '#A77100') : palette.textMuted, marginBottom: 3, ...textStyles.caption }}>
          {isSpeaking ? 'OVOZ CHALINYAPTI' : 'INGLIZCHA TALAFFUZ'}
        </Text>
        <Text style={{ color: canPlay ? palette.text : palette.textSoft, ...textStyles.bodySmall }}>{title}</Text>
        <Text style={{ color: palette.textMuted, marginTop: 2, ...textStyles.caption }}>{subtitle}</Text>
      </View>
      <View
        style={{
          minWidth: 88,
          paddingHorizontal: 12,
          paddingVertical: 9,
          borderRadius: radii.pill,
          backgroundColor: canPlay ? (isSpeaking ? '#D8FBF6' : '#FFF4CC') : '#ECE7E1',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 6,
          borderWidth: 1,
          borderColor: canPlay ? (isSpeaking ? '#A7EADF' : '#FFE09A') : palette.borderSoft,
        }}>
        <AppIcon icon={Waves} size={12} color={canPlay ? (isSpeaking ? '#26847C' : '#A77100') : palette.textMuted} />
        <Text style={{ color: canPlay ? (isSpeaking ? '#26847C' : '#A77100') : palette.textMuted, ...textStyles.caption }}>
          {isSpeaking ? 'Gapiryapti' : 'Eshit'}
        </Text>
      </View>
    </Pressable>
  );
}
