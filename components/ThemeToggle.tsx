import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../lib/utils';
import { useThemeStore } from '../stores/theme-store';
import { Spacing } from '../constants/theme';

export default function ThemeToggle() {
  const colors = useColors();
  const { mode, toggleTheme } = useThemeStore();

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={[styles.toggle, { backgroundColor: colors.surfaceElevated }]}
      activeOpacity={0.7}
    >
      <MaterialCommunityIcons
        name={mode === 'dark' ? 'weather-sunny' : 'weather-night'}
        size={22}
        color={mode === 'dark' ? '#FFD60A' : '#6B7280'}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  toggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
