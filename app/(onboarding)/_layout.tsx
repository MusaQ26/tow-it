import { Stack } from 'expo-router';
import { Colors } from '../../constants/theme';
import { useThemeStore } from '../../stores/theme-store';

export default function OnboardingLayout() {
  const mode = useThemeStore((s) => s.mode);
  const colors = Colors[mode];

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="vehicle-setup" />
    </Stack>
  );
}
