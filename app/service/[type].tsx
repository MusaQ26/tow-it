import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../../lib/utils';
import { useLocationStore } from '../../stores/location-store';
import { useServiceStore, ServiceProvider } from '../../stores/service-store';
import { mockApi } from '../../lib/mock-api';
import { SERVICES } from '../../constants/services';
import ServiceProviderCard from '../../components/ServiceProviderCard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants/theme';

export default function ServiceDetailScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const router = useRouter();
  const colors = useColors();
  const location = useLocationStore();
  const { setProviders, providers, setActiveBooking, setLoading, isLoading } = useServiceStore();
  const [loaded, setLoaded] = useState(false);

  const service = SERVICES.find((s) => s.id === type);

  useEffect(() => {
    loadProviders();
  }, [type]);

  const loadProviders = async () => {
    setLoading(true);
    const data = await mockApi.getProviders(type!, location.latitude, location.longitude);
    setProviders(data);
    setLoading(false);
    setLoaded(true);
  };

  const handleRequest = async (provider: ServiceProvider) => {
    setLoading(true);
    const booking = await mockApi.requestService(type!, provider.id, providers);
    setActiveBooking(booking);
    setLoading(false);
    router.push('/service/booking');
  };

  if (!service) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text, textAlign: 'center', marginTop: 100 }}>
          Service not found
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>{service.title}</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            Near {location.city}
          </Text>
        </View>
        <View style={[styles.headerIcon, { backgroundColor: service.color + '18' }]}>
          <MaterialCommunityIcons name={service.icon as any} size={24} color={service.color} />
        </View>
      </View>

      {/* Mini Map */}
      <View style={[styles.miniMap, { backgroundColor: colors.surfaceElevated }]}>
        {/* Grid */}
        {Array.from({ length: 5 }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={[
              styles.gridH,
              { top: `${(i + 1) * 18}%`, backgroundColor: colors.border + '30' },
            ]}
          />
        ))}
        {/* User dot */}
        <View style={styles.userDotContainer}>
          <View style={styles.userDotOuter}>
            <View style={styles.userDot} />
          </View>
        </View>
        {/* Provider dots */}
        {providers.slice(0, 5).map((p, i) => {
          const positions = [
            { left: '25%', top: '30%' },
            { left: '65%', top: '25%' },
            { left: '40%', top: '65%' },
            { left: '75%', top: '55%' },
            { left: '20%', top: '70%' },
          ];
          return (
            <View
              key={p.id}
              style={[
                styles.providerDot,
                positions[i] as any,
                { backgroundColor: service.color },
              ]}
            >
              <MaterialCommunityIcons name={service.icon as any} size={10} color="#FFF" />
            </View>
          );
        })}
        <View style={[styles.mapTag, { backgroundColor: colors.surface + 'DD' }]}>
          <Text style={[styles.mapTagText, { color: colors.textTertiary }]}>
            {providers.length} nearby providers
          </Text>
        </View>
      </View>

      {/* Providers List */}
      {isLoading && !loaded ? (
        <LoadingSpinner message="Finding nearby providers..." />
      ) : (
        <FlatList
          data={providers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ServiceProviderCard
              provider={item}
              onRequest={() => handleRequest(item)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={[styles.listTitle, { color: colors.text }]}>
              Available Providers ({providers.filter((p) => p.isAvailable).length})
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  headerTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  headerSubtitle: {
    fontSize: FontSize.sm,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniMap: {
    height: 160,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    position: 'relative',
    overflow: 'hidden',
  },
  gridH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },
  userDotContainer: {
    position: 'absolute',
    left: '48%',
    top: '45%',
  },
  userDotOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#3B82F6',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  providerDot: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  mapTag: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  mapTagText: {
    fontSize: FontSize.xs,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  listTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    marginBottom: Spacing.md,
  },
});
