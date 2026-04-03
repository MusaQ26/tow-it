import { Stack } from 'expo-router';
import { Colors } from '../../constants/theme';
import { useThemeStore } from '../../stores/theme-store';

export default function AuthLayout() {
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
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
