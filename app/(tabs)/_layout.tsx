import { AppIcon } from '@/src/components/ui/app-icon';
import { palette, shadows, spacing, textStyles } from '@/src/core/theme/tokens';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { House, Map, RotateCcw, Settings2, Trophy } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function TabIcon({ type, active }: { type: 'home' | 'journey' | 'review' | 'progress' | 'settings'; active: boolean }) {
  const stroke = active ? palette.ink : palette.textMuted;
  const Icon = {
    home: House,
    journey: Map,
    review: RotateCcw,
    progress: Trophy,
    settings: Settings2,
  }[type];

  return <AppIcon icon={Icon} size={20} color={stroke} strokeWidth={2.2} />;
}

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const labels = ['Home', "Yo'l", 'Mashq', 'Yutuqlar', 'Sozlamalar'];
  const icons: Array<'home' | 'journey' | 'review' | 'progress' | 'settings'> = ['home', 'journey', 'review', 'progress', 'settings'];

  return (
    <View
      style={{
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.xs,
        paddingBottom: Math.max(insets.bottom, spacing.sm),
        backgroundColor: 'transparent',
      }}>
      <View
        style={{
          borderRadius: 30,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.34)',
          backgroundColor: 'rgba(255,252,247,0.18)',
          ...shadows.floating,
        }}>
        <BlurView intensity={42} tint="light" style={{ paddingVertical: spacing.xs, paddingHorizontal: spacing.xs }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: spacing.xs,
            }}>
            {state.routes.map((route, index) => {
              const isFocused = state.index === index;
              const onPress = () => {
                const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              };

              return (
                <Pressable
                  key={route.key}
                  onPress={onPress}
                  style={{
                    flex: 1,
                    minHeight: 58,
                    borderRadius: 24,
                    backgroundColor: isFocused ? 'rgba(217,178,111,0.92)' : 'rgba(255,252,247,0.18)',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    borderWidth: 1,
                    borderColor: isFocused ? 'rgba(217,178,111,0.34)' : 'rgba(255,255,255,0.24)',
                    ...(!isFocused ? shadows.card : shadows.floating),
                  }}>
                  <TabIcon type={icons[index]} active={isFocused} />
                  <Text style={{ color: isFocused ? palette.ink : palette.textMuted, ...textStyles.caption }}>{labels[index]}</Text>
                </Pressable>
              );
            })}
          </View>
        </BlurView>
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Tabs.Screen name="home" options={{ title: 'Bosh sahifa' }} />
      <Tabs.Screen name="journey" options={{ title: "Yo'l" }} />
      <Tabs.Screen name="review" options={{ title: 'Mashq' }} />
      <Tabs.Screen name="progress" options={{ title: 'Yutuqlar' }} />
      <Tabs.Screen name="settings" options={{ title: 'Sozlamalar' }} />
    </Tabs>
  );
}
