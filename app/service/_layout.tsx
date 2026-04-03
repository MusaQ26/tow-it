import { Stack } from 'expo-router';
import { Colors } from '../../constants/theme';
import { useThemeStore } from '../../stores/theme-store';

export default function ServiceLayout() {
  const mode = useThemeStore((s) => s.mode);
  const colors = Colors[mode];

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="[type]" />
      <Stack.Screen name="booking" />
    </Stack>
  );
}
