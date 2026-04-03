import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../lib/utils';
import { BorderRadius, FontSize, FontWeight, Shadow, Spacing } from '../constants/theme';
import { ServiceProvider } from '../stores/service-store';

interface ServiceProviderCardProps {
  provider: ServiceProvider;
  onRequest: () => void;
}

export default function ServiceProviderCard({ provider, onRequest }: ServiceProviderCardProps) {
  const colors = useColors();

  const handleCall = () => {
    Linking.openURL(`tel:${provider.phone}`).catch(() => {
      Alert.alert('Unable to make call', `Call ${provider.phone} manually.`);
    });
  };

  const handleNavigate = () => {
    Alert.alert('Navigation', `Opening directions to ${provider.name}...\n\n${provider.address}`);
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
        Shadow.sm,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.name, { color: colors.text }]}>{provider.name}</Text>
          <Text style={[styles.address, { color: colors.textSecondary }]} numberOfLines={1}>
            {provider.address}
          </Text>
        </View>
        {provider.isAvailable ? (
          <View style={[styles.badge, { backgroundColor: colors.successLight }]}>
            <Text style={[styles.badgeText, { color: colors.success }]}>Available</Text>
          </View>
        ) : (
          <View style={[styles.badge, { backgroundColor: colors.dangerLight }]}>
            <Text style={[styles.badgeText, { color: colors.danger }]}>Busy</Text>
          </View>
        )}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="map-marker-distance" size={16} color={colors.primary} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>{provider.distance}</Text>
        </View>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={colors.accent} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>{provider.eta}</Text>
        </View>
        <View style={styles.stat}>
          <MaterialCommunityIcons name="star" size={16} color="#F59E0B" />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            {provider.rating} ({provider.reviews})
          </Text>
        </View>
        {provider.price && (
          <View style={styles.stat}>
            <Text style={[styles.price, { color: colors.primary }]}>{provider.price}</Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.surfaceElevated }]}
          onPress={handleCall}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="phone" size={20} color={colors.accent} />
          <Text style={[styles.actionText, { color: colors.accent }]}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: colors.surfaceElevated }]}
          onPress={handleNavigate}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="navigation" size={20} color={colors.secondary} />
          <Text style={[styles.actionText, { color: colors.secondary }]}>Navigate</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.requestBtn, { backgroundColor: colors.primary }]}
          onPress={onRequest}
          activeOpacity={0.8}
          disabled={!provider.isAvailable}
        >
          <Text style={styles.requestText}>Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  headerLeft: {
    flex: 1,
    marginRight: Spacing.md,
  },
  name: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    marginBottom: 2,
  },
  address: {
    fontSize: FontSize.sm,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: FontSize.sm,
    marginLeft: 4,
  },
  price: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 4,
  },
  actionText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
  requestBtn: {
    flex: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  requestText: {
    color: '#FFF',
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
});
