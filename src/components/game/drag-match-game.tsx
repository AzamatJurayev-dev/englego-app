import { AssetIllustration } from '@/src/components/common/asset-illustration';
import { BaseGameProps } from '@/src/components/game/game-types';
import { ComboBadge } from '@/src/components/ui/combo-badge';
import { AppCard } from '@/src/components/ui/app-card';
import { palette, radii, spacing, textStyles } from '@/src/core/theme/tokens';
import { useMemo, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, Text, View } from 'react-native';

type MeasuredBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function DragMatchGame({ items, onComplete, onComboChange }: BaseGameProps) {
  const pairs = useMemo(() => items.slice(0, 3), [items]);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const dragValues = useRef<Record<string, Animated.ValueXY>>({});
  const targetRefs = useRef<Record<string, View | null>>({});

  const getDragValue = (id: string) => {
    if (!dragValues.current[id]) {
      dragValues.current[id] = new Animated.ValueXY();
    }

    return dragValues.current[id];
  };

  const resetDrag = (id: string) => {
    Animated.spring(getDragValue(id), {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
      speed: 22,
      bounciness: 6,
    }).start();
  };

  const finishIfNeeded = (nextMatched: string[], nextWrongIds: string[], nextMaxCombo: number) => {
    if (nextMatched.length === pairs.length) {
      onComplete({
        correctCount: nextMatched.length,
        wrongCount: nextWrongIds.length,
        score: Math.round((nextMatched.length / Math.max(nextMatched.length + nextWrongIds.length, 1)) * 100),
        wrongItemIds: nextWrongIds,
        maxCombo: nextMaxCombo,
      });
    }
  };

  const measureTarget = (id: string) =>
    new Promise<MeasuredBox | null>((resolve) => {
      const target = targetRefs.current[id];
      if (!target) {
        resolve(null);
        return;
      }

      target.measureInWindow((x, y, width, height) => {
        resolve({ x, y, width, height });
      });
    });

  const resolveDrop = async (wordId: string, moveX: number, moveY: number) => {
    const measurements = await Promise.all(
      pairs.map(async (item) => ({
        id: item.id,
        box: await measureTarget(item.id),
      })),
    );

    const target = measurements.find(({ box }) => {
      if (!box) {
        return false;
      }

      return moveX >= box.x && moveX <= box.x + box.width && moveY >= box.y && moveY <= box.y + box.height;
    });

    if (!target) {
      return;
    }

    if (target.id === wordId) {
      const nextMatched = matched.includes(wordId) ? matched : [...matched, wordId];
      const nextCombo = combo + 1;
      const nextMaxCombo = Math.max(maxCombo, nextCombo);
      setMatched(nextMatched);
      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      onComboChange?.(nextCombo);
      finishIfNeeded(nextMatched, wrongIds, nextMaxCombo);
      return;
    }

    const nextWrongIds = [...wrongIds, wordId];
    setWrongIds(nextWrongIds);
    setCombo(0);
    onComboChange?.(0);
    finishIfNeeded(matched, nextWrongIds, maxCombo);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <AppCard color="#F6FBFF">
        <Text style={{ color: palette.primaryDark, ...textStyles.caption }}>SUDRASH REJIMI</Text>
        <Text style={{ color: palette.text, marginTop: spacing.xs, ...textStyles.sectionTitle }}>Sudrab moslang</Text>
        <Text style={{ color: palette.textSoft, marginTop: spacing.xs, ...textStyles.bodySmall }}>
          Pastdagi inglizcha so'zni yuqoridagi to'g'ri rasmga olib boring.
        </Text>
        <View style={{ marginTop: spacing.sm }}>
          <ComboBadge combo={combo} />
        </View>
      </AppCard>

      <View style={{ gap: spacing.md }}>
        {pairs.map((item) => {
          const isMatched = matched.includes(item.id);
          const isWrongTarget = wrongIds.includes(item.id) && !isMatched;

          return (
            <Pressable
              key={item.id}
              ref={(node) => {
                targetRefs.current[item.id] = node;
              }}
              style={{
                borderRadius: radii.lg,
                padding: spacing.md,
                backgroundColor: isMatched ? '#E5F9EE' : '#FFFFFF',
                borderWidth: 2,
                borderColor: isMatched ? palette.success : isWrongTarget ? '#F3A6A6' : palette.borderSoft,
              }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                <AssetIllustration assetKey={item.image} size={60} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: palette.text, ...textStyles.cardTitle }}>{isMatched ? 'Moslandi' : item.uzbekTranslation}</Text>
                  <Text style={{ color: palette.textSoft, marginTop: 4, ...textStyles.caption }}>Bu yerga to'g'ri inglizcha so'zni olib keling</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {pairs.map((item) => {
          const isMatched = matched.includes(item.id);
          const dragValue = getDragValue(item.id);
          const responder = PanResponder.create({
            onStartShouldSetPanResponder: () => !isMatched,
            onMoveShouldSetPanResponder: () => !isMatched,
            onPanResponderGrant: () => {
              setActiveDragId(item.id);
            },
            onPanResponderMove: Animated.event([null, { dx: dragValue.x, dy: dragValue.y }], {
              useNativeDriver: false,
            }),
            onPanResponderRelease: (_, gestureState) => {
              setActiveDragId(null);

              void resolveDrop(item.id, gestureState.moveX, gestureState.moveY).finally(() => {
                resetDrag(item.id);
              });
            },
            onPanResponderTerminate: () => {
              setActiveDragId(null);
              resetDrag(item.id);
            },
          });

          return (
            <Animated.View
              key={`drag-${item.id}`}
              {...responder.panHandlers}
              style={{
                width: '31%',
                borderRadius: radii.lg,
                backgroundColor: activeDragId === item.id ? '#FFF2E7' : '#FFFDF6',
                padding: spacing.md,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: activeDragId === item.id ? '#FFD3B2' : '#F2E6D3',
                opacity: isMatched ? 0.35 : 1,
                zIndex: activeDragId === item.id ? 2 : 0,
                transform: dragValue.getTranslateTransform(),
              }}>
              <Text style={{ color: palette.text, textAlign: 'center', ...textStyles.bodySmall }}>{item.englishWord}</Text>
              <Text style={{ color: palette.textMuted, marginTop: 6, ...textStyles.caption }}>{isMatched ? 'Tayyor' : 'Sudrab olib boring'}</Text>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}
