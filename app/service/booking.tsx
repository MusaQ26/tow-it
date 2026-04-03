import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors, formatTime } from '../../lib/utils';
import { useServiceStore } from '../../stores/service-store';
import BookingTracker from '../../components/BookingTracker';
import Button from '../../components/ui/Button';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants/theme';
import { SERVICES } from '../../constants/services';

const STATUSES = ['requested', 'assigned', 'en-route', 'arrived', 'completed'] as const;

export default function BookingScreen() {
  const router = useRouter();
  const colors = useColors();
  const { activeBooking, updateBookingStatus, addToHistory, setActiveBooking } = useServiceStore();
  const [statusIndex, setStatusIndex] = useState(0);

  const service = SERVICES.find((s) => s.id === activeBooking?.serviceType);

  // Simulate status progression
  useEffect(() => {
    if (!activeBooking || activeBooking.status === 'completed') return;

    const interval = setInterval(() => {
      setStatusIndex((prev) => {
        const next = prev + 1;
        if (next < STATUSES.length) {
          updateBookingStatus(STATUSES[next]);
          return next;
        }
        clearInterval(interval);
        return prev;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeBooking?.id]);

  const handleCancel = () => {
    Alert.alert('Cancel Booking', 'Are you sure you want to cancel?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: () => {
          if (activeBooking) {
            updateBookingStatus('cancelled');
            setActiveBooking(null);
          }
          router.back();
        },
      },
    ]);
  };

  const handleDone = () => {
    if (activeBooking) {
      addToHistory(activeBooking);
      setActiveBooking(null);
    }
    router.replace('/(tabs)');
  };

  if (!activeBooking) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="check-circle" size={64} color={colors.success} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No Active Booking</Text>
          <Button title="Go Home" onPress={() => router.replace('/(tabs)')} />
        </View>
      </SafeAreaView>
    );
  }

  const isCompleted = activeBooking.status === 'completed';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            {isCompleted ? 'Booking Complete' : 'Live Tracking'}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Service Info Card */}
        <View style={[styles.serviceCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View
            style={[
              styles.serviceIcon,
              { backgroundColor: (service?.color || colors.primary) + '18' },
            ]}
          >
            <MaterialCommunityIcons
              name={(service?.icon || 'wrench') as any}
              size={32}
              color={service?.color || colors.primary}
            />
          </View>
          <Text style={[styles.serviceTitle, { color: colors.text }]}>
            {activeBooking.serviceTitle}
          </Text>
          <Text style={[styles.bookingId, { color: colors.textTertiary }]}>
            Booking #{activeBooking.id.slice(-6).toUpperCase()}
          </Text>
        </View>

        {/* Status Tracker */}
        <BookingTracker booking={activeBooking} />

        {/* ETA Card */}
        {!isCompleted && (
          <View style={[styles.etaCard, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '30' }]}>
            <MaterialCommunityIcons name="clock-fast" size={24} color={colors.primary} />
            <View style={styles.etaInfo}>
              <Text style={[styles.etaLabel, { color: colors.textSecondary }]}>
                Estimated Arrival
              </Text>
              <Text style={[styles.etaTime, { color: colors.primary }]}>
                {activeBooking.estimatedArrival}
              </Text>
            </View>
          </View>
        )}

        {/* Provider Card */}
        <View style={[styles.providerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.providerLabel, { color: colors.textSecondary }]}>
            Service Provider
          </Text>
          <View style={styles.providerInfo}>
            <View style={[styles.providerAvatar, { backgroundColor: colors.surfaceElevated }]}>
              <MaterialCommunityIcons name="account" size={28} color={colors.textSecondary} />
            </View>
            <View style={styles.providerDetails}>
              <Text style={[styles.providerName, { color: colors.text }]}>
                {activeBooking.provider.name}
              </Text>
              <Text style={[styles.providerAddress, { color: colors.textSecondary }]}>
                {activeBooking.provider.address}
              </Text>
            </View>
          </View>
          <View style={styles.providerActions}>
            <TouchableOpacity style={[styles.providerBtn, { backgroundColor: colors.surfaceElevated }]}>
              <MaterialCommunityIcons name="phone" size={20} color={colors.accent} />
              <Text style={[styles.providerBtnText, { color: colors.accent }]}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.providerBtn, { backgroundColor: colors.surfaceElevated }]}>
              <MaterialCommunityIcons name="message-text" size={20} color={colors.secondary} />
              <Text style={[styles.providerBtnText, { color: colors.secondary }]}>Message</Text>
            </TouchableOpacity>
          </View>
          {activeBooking.price && (
            <View style={[styles.priceRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Total</Text>
              <Text style={[styles.priceValue, { color: colors.primary }]}>
                {activeBooking.price}
              </Text>
            </View>
          )}
        </View>

        {/* Actions */}
        {isCompleted ? (
          <Button
            title="Done — Go Home"
            onPress={handleDone}
            fullWidth
            size="lg"
            style={{ marginTop: Spacing.lg }}
          />
        ) : (
          <Button
            title="Cancel Booking"
            onPress={handleCancel}
            variant="danger"
            fullWidth
            size="lg"
            style={{ marginTop: Spacing.lg }}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  serviceCard: {
    alignItems: 'center',
    padding: Spacing.xxl,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    borderWidth: 1,
  },
  serviceIcon: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  serviceTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  bookingId: {
    fontSize: FontSize.sm,
    marginTop: 4,
    letterSpacing: 1,
  },
  etaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.lg,
    borderWidth: 1,
  },
  etaInfo: {
    marginLeft: Spacing.md,
  },
  etaLabel: {
    fontSize: FontSize.sm,
  },
  etaTime: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  providerCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.lg,
    borderWidth: 1,
  },
  providerLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    marginBottom: Spacing.md,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  providerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  providerDetails: {
    flex: 1,
  },
  providerName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  providerAddress: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  providerActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  providerBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 6,
  },
  providerBtnText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  priceLabel: {
    fontSize: FontSize.md,
  },
  priceValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
  },
  emptyTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
});
