import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../lib/utils';
import { BorderRadius, FontSize, FontWeight, Spacing } from '../constants/theme';
import { Booking } from '../stores/service-store';

const STEPS = [
  { key: 'requested', label: 'Requested', icon: 'send' },
  { key: 'assigned', label: 'Assigned', icon: 'account-check' },
  { key: 'en-route', label: 'En Route', icon: 'car' },
  { key: 'arrived', label: 'Arrived', icon: 'map-marker-check' },
  { key: 'completed', label: 'Done', icon: 'check-circle' },
] as const;

interface BookingTrackerProps {
  booking: Booking;
}

export default function BookingTracker({ booking }: BookingTrackerProps) {
  const colors = useColors();
  const currentIndex = STEPS.findIndex((s) => s.key === booking.status);

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.title, { color: colors.text }]}>Booking Status</Text>
      <View style={styles.stepsContainer}>
        {STEPS.map((step, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <View key={step.key} style={styles.stepRow}>
              <View style={styles.stepIndicator}>
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor: isActive ? colors.primary : colors.surfaceElevated,
                      borderColor: isActive ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={step.icon as any}
                    size={16}
                    color={isActive ? '#FFF' : colors.textTertiary}
                  />
                </View>
                {index < STEPS.length - 1 && (
                  <View
                    style={[
                      styles.line,
                      { backgroundColor: index < currentIndex ? colors.primary : colors.border },
                    ]}
                  />
                )}
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  {
                    color: isCurrent ? colors.primary : isActive ? colors.text : colors.textTertiary,
                    fontWeight: isCurrent ? FontWeight.bold : FontWeight.regular,
                  },
                ]}
              >
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    marginBottom: Spacing.lg,
  },
  stepsContainer: {},
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIndicator: {
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    height: 24,
  },
  stepLabel: {
    fontSize: FontSize.md,
    marginTop: 6,
  },
});
