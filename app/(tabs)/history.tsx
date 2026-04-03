import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors, formatDate } from '../../lib/utils';
import { useServiceStore, Booking } from '../../stores/service-store';
import { mockApi } from '../../lib/mock-api';
import { SERVICES } from '../../constants/services';
import RatingStars from '../../components/RatingStars';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants/theme';

export default function HistoryScreen() {
  const colors = useColors();
  const { history, setHistory, rateBooking, isLoading, setLoading } = useServiceStore();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    const data = await mockApi.getHistory();
    setHistory(data);
    setLoading(false);
    setLoaded(true);
  };

  const getServiceColor = (type: string) =>
    SERVICES.find((s) => s.id === type)?.color || '#666';

  const getServiceIcon = (type: string) =>
    SERVICES.find((s) => s.id === type)?.icon || 'wrench';

  const handleRate = (bookingId: string) => {
    Alert.alert('Rate Service', 'How was your experience?', [
      { text: '⭐ 1', onPress: () => rateBooking(bookingId, 1, '') },
      { text: '⭐ 3', onPress: () => rateBooking(bookingId, 3, '') },
      { text: '⭐⭐⭐⭐⭐ 5', onPress: () => rateBooking(bookingId, 5, 'Excellent!') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const renderBooking = ({ item }: { item: Booking }) => (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.iconBg,
            { backgroundColor: getServiceColor(item.serviceType) + '18' },
          ]}
        >
          <MaterialCommunityIcons
            name={getServiceIcon(item.serviceType) as any}
            size={24}
            color={getServiceColor(item.serviceType)}
          />
        </View>
        <View style={styles.cardInfo}>
          <Text style={[styles.serviceTitle, { color: colors.text }]}>
            {item.serviceTitle}
          </Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>
            {formatDate(item.createdAt)}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === 'completed' ? colors.successLight : colors.warningLight,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color: item.status === 'completed' ? colors.success : colors.warning,
              },
            ]}
          >
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.providerRow}>
        <MaterialCommunityIcons name="account" size={18} color={colors.textSecondary} />
        <Text style={[styles.providerName, { color: colors.text }]}>
          {item.provider.name}
        </Text>
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <MaterialCommunityIcons name="clock-outline" size={14} color={colors.textTertiary} />
          <Text style={[styles.metaText, { color: colors.textTertiary }]}>
            {item.estimatedArrival}
          </Text>
        </View>
        {item.price && (
          <View style={styles.metaItem}>
            <MaterialCommunityIcons name="cash" size={14} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textTertiary }]}>
              {item.price}
            </Text>
          </View>
        )}
      </View>

      {item.rating ? (
        <View style={styles.ratingRow}>
          <RatingStars rating={item.rating} size={16} />
          {item.review && (
            <Text style={[styles.review, { color: colors.textSecondary }]}>
              "{item.review}"
            </Text>
          )}
        </View>
      ) : (
        item.status === 'completed' && (
          <TouchableOpacity
            style={[styles.rateBtn, { borderColor: colors.primary }]}
            onPress={() => handleRate(item.id)}
          >
            <MaterialCommunityIcons name="star-outline" size={16} color={colors.primary} />
            <Text style={[styles.rateText, { color: colors.primary }]}>Rate & Review</Text>
          </TouchableOpacity>
        )
      )}
    </View>
  );

  if (isLoading && !loaded) {
    return <LoadingSpinner fullScreen message="Loading history..." />;
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Service History</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {history.length} total services
        </Text>
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons
            name="history"
            size={80}
            color={colors.textTertiary}
          />
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No service history yet
          </Text>
          <Text style={[styles.emptyDesc, { color: colors.textTertiary }]}>
            Your past service requests will appear here
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={renderBooking}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
  },
  subtitle: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  card: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  cardInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
  date: {
    fontSize: FontSize.sm,
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  providerName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    marginLeft: Spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: FontSize.sm,
  },
  ratingRow: {
    marginTop: Spacing.xs,
  },
  review: {
    fontSize: FontSize.sm,
    fontStyle: 'italic',
    marginTop: 4,
  },
  rateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: 4,
  },
  rateText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    marginTop: Spacing.lg,
  },
  emptyDesc: {
    fontSize: FontSize.sm,
    marginTop: Spacing.sm,
  },
});
