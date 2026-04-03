import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../../lib/utils';
import { useAuthStore } from '../../stores/auth-store';
import { useVehicleStore } from '../../stores/vehicle-store';
import { SERVICES } from '../../constants/services';
import ServiceCard from '../../components/ServiceCard';
import VehicleCard from '../../components/VehicleCard';
import EmergencyButton from '../../components/EmergencyButton';
import ThemeToggle from '../../components/ThemeToggle';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../../constants/theme';

export default function DashboardScreen() {
  const router = useRouter();
  const colors = useColors();
  const user = useAuthStore((s) => s.user);
  const { vehicles, selectedVehicle, selectVehicle } = useVehicleStore();

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleServicePress = (serviceId: string) => {
    router.push(`/service/${serviceId}`);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              {greeting()} 👋
            </Text>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user?.fullName || 'Guest User'}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <ThemeToggle />
            <TouchableOpacity
              style={[styles.notifBtn, { backgroundColor: colors.surfaceElevated }]}
              onPress={() => {}}
            >
              <MaterialCommunityIcons name="bell-outline" size={22} color={colors.textSecondary} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Location Bar */}
        <View style={[styles.locationBar, { backgroundColor: colors.surfaceElevated }]}>
          <MaterialCommunityIcons name="map-marker" size={18} color={colors.primary} />
          <Text style={[styles.locationText, { color: colors.text }]}>
            Islamabad, Pakistan
          </Text>
          <MaterialCommunityIcons name="chevron-down" size={18} color={colors.textTertiary} />
        </View>

        {/* Vehicle Selector */}
        {vehicles.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>My Vehicle</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.vehicleScroll}
            >
              {vehicles.map((v) => (
                <VehicleCard
                  key={v.id}
                  vehicle={v}
                  compact
                  selected={selectedVehicle?.id === v.id}
                  onPress={() => selectVehicle(v)}
                />
              ))}
              <TouchableOpacity
                style={[styles.addVehicleBtn, { borderColor: colors.border }]}
                onPress={() => router.push('/(onboarding)/vehicle-setup')}
              >
                <MaterialCommunityIcons name="plus" size={18} color={colors.primary} />
                <Text style={[styles.addVehicleText, { color: colors.primary }]}>Add</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}

        {/* Quick Emergency */}
        <TouchableOpacity
          style={styles.emergencyBanner}
          onPress={() => router.push('/emergency')}
          activeOpacity={0.9}
        >
          <View style={styles.emergencyLeft}>
            <MaterialCommunityIcons name="alert-circle" size={24} color="#FFF" />
            <View style={styles.emergencyTextCol}>
              <Text style={styles.emergencyTitle}>Emergency?</Text>
              <Text style={styles.emergencyDesc}>
                Tap for instant help → SOS
              </Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#FFF" />
        </TouchableOpacity>

        {/* Service Grid */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Services</Text>
          <View style={styles.grid}>
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                onPress={() => handleServicePress(service.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Emergency Button */}
      <EmergencyButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  headerLeft: {},
  greeting: {
    fontSize: FontSize.sm,
    marginBottom: 2,
  },
  userName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.xl,
  },
  locationText: {
    flex: 1,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    marginLeft: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    marginBottom: Spacing.md,
  },
  vehicleScroll: {
    flexDirection: 'row',
  },
  addVehicleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  addVehicleText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    marginLeft: 4,
  },
  emergencyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FF3B30',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  emergencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emergencyTextCol: {
    marginLeft: Spacing.md,
  },
  emergencyTitle: {
    color: '#FFF',
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  emergencyDesc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSize.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
