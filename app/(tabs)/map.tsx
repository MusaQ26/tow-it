import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../../lib/utils';
import { useLocationStore } from '../../stores/location-store';
import { SERVICES } from '../../constants/services';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants/theme';

const { width } = Dimensions.get('window');

const MOCK_MARKERS = [
  { id: 1, type: 'mechanic', name: 'Ali Mechanic', x: 0.3, y: 0.4 },
  { id: 2, type: 'petrol-pump', name: 'PSO F-8', x: 0.6, y: 0.3 },
  { id: 3, type: 'tow-truck', name: 'Quick Tow', x: 0.45, y: 0.65 },
  { id: 4, type: 'hotel', name: 'Serena Hotel', x: 0.7, y: 0.55 },
  { id: 5, type: 'ev-charging', name: 'ChargeUp', x: 0.2, y: 0.7 },
  { id: 6, type: 'car-wash', name: 'SparkleWash', x: 0.8, y: 0.4 },
  { id: 7, type: 'ambulance', name: 'Rescue 1122', x: 0.5, y: 0.25 },
  { id: 8, type: 'battery', name: 'PowerStart', x: 0.35, y: 0.8 },
];

export default function MapScreen() {
  const colors = useColors();
  const location = useLocationStore();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<typeof MOCK_MARKERS[0] | null>(null);

  const filteredMarkers = selectedCategory
    ? MOCK_MARKERS.filter((m) => m.type === selectedCategory)
    : MOCK_MARKERS;

  const getServiceInfo = (type: string) =>
    SERVICES.find((s) => s.id === type);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Map</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {location.city}, Pakistan
        </Text>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterContent}
      >
        <TouchableOpacity
          style={[
            styles.filterChip,
            {
              backgroundColor: !selectedCategory ? colors.primary : colors.surfaceElevated,
              borderColor: !selectedCategory ? colors.primary : colors.border,
            },
          ]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text
            style={[
              styles.filterText,
              { color: !selectedCategory ? '#FFF' : colors.textSecondary },
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        {SERVICES.slice(0, 8).map((s) => (
          <TouchableOpacity
            key={s.id}
            style={[
              styles.filterChip,
              {
                backgroundColor: selectedCategory === s.id ? s.color + '20' : colors.surfaceElevated,
                borderColor: selectedCategory === s.id ? s.color : colors.border,
              },
            ]}
            onPress={() => setSelectedCategory(selectedCategory === s.id ? null : s.id)}
          >
            <MaterialCommunityIcons
              name={s.icon as any}
              size={16}
              color={selectedCategory === s.id ? s.color : colors.textSecondary}
            />
            <Text
              style={[
                styles.filterText,
                { color: selectedCategory === s.id ? s.color : colors.textSecondary },
              ]}
            >
              {s.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Mock Map */}
      <View style={[styles.mapContainer, { backgroundColor: colors.surfaceElevated }]}>
        {/* Mock map background - grid lines to simulate a map */}
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={[
              styles.gridLineH,
              {
                top: `${(i + 1) * 11}%`,
                backgroundColor: colors.border + '40',
              },
            ]}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <View
            key={`v-${i}`}
            style={[
              styles.gridLineV,
              {
                left: `${(i + 1) * 14}%`,
                backgroundColor: colors.border + '40',
              },
            ]}
          />
        ))}

        {/* Road lines */}
        <View style={[styles.mainRoad, { backgroundColor: colors.textTertiary + '30' }]} />
        <View style={[styles.crossRoad, { backgroundColor: colors.textTertiary + '30' }]} />

        {/* Map label */}
        <View style={[styles.mapLabel, { backgroundColor: colors.surface + 'CC' }]}>
          <MaterialCommunityIcons name="map" size={14} color={colors.textTertiary} />
          <Text style={[styles.mapLabelText, { color: colors.textTertiary }]}>
            Islamabad Mock Map
          </Text>
        </View>

        {/* User location */}
        <View style={[styles.userMarker, { left: '48%', top: '48%' }]}>
          <View style={styles.userDotOuter}>
            <View style={styles.userDot} />
          </View>
        </View>

        {/* Service markers */}
        {filteredMarkers.map((marker) => {
          const svcInfo = getServiceInfo(marker.type);
          const isSelected = selectedMarker?.id === marker.id;
          return (
            <TouchableOpacity
              key={marker.id}
              style={[
                styles.marker,
                {
                  left: `${marker.x * 90 + 5}%`,
                  top: `${marker.y * 85 + 5}%`,
                },
              ]}
              onPress={() => setSelectedMarker(isSelected ? null : marker)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.markerIcon,
                  {
                    backgroundColor: svcInfo?.color || colors.primary,
                    transform: [{ scale: isSelected ? 1.3 : 1 }],
                  },
                  isSelected && Shadow.md,
                ]}
              >
                <MaterialCommunityIcons
                  name={svcInfo?.icon as any || 'map-marker'}
                  size={16}
                  color="#FFF"
                />
              </View>
              {isSelected && (
                <View style={[styles.markerLabel, { backgroundColor: colors.surface }]}>
                  <Text style={[styles.markerName, { color: colors.text }]}>
                    {marker.name}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bottom Info */}
      {selectedMarker && (
        <View style={[styles.bottomSheet, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.bottomHeader}>
            <View
              style={[
                styles.bottomIcon,
                { backgroundColor: (getServiceInfo(selectedMarker.type)?.color || '#666') + '18' },
              ]}
            >
              <MaterialCommunityIcons
                name={getServiceInfo(selectedMarker.type)?.icon as any || 'map-marker'}
                size={24}
                color={getServiceInfo(selectedMarker.type)?.color || '#666'}
              />
            </View>
            <View style={styles.bottomInfo}>
              <Text style={[styles.bottomName, { color: colors.text }]}>
                {selectedMarker.name}
              </Text>
              <Text style={[styles.bottomType, { color: colors.textSecondary }]}>
                {getServiceInfo(selectedMarker.type)?.title}
              </Text>
            </View>
          </View>
          <View style={styles.bottomActions}>
            <TouchableOpacity style={[styles.bottomBtn, { backgroundColor: colors.primary }]}>
              <MaterialCommunityIcons name="phone" size={18} color="#FFF" />
              <Text style={styles.bottomBtnText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.bottomBtn, { backgroundColor: colors.secondary }]}>
              <MaterialCommunityIcons name="navigation" size={18} color="#FFF" />
              <Text style={styles.bottomBtnText}>Navigate</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
  },
  subtitle: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  filterRow: {
    maxHeight: 46,
    marginBottom: Spacing.md,
  },
  filterContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    gap: 4,
  },
  filterText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
  mapContainer: {
    flex: 1,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
  },
  mainRoad: {
    position: 'absolute',
    left: '20%',
    right: '20%',
    top: '45%',
    height: 8,
    borderRadius: 4,
  },
  crossRoad: {
    position: 'absolute',
    top: '15%',
    bottom: '15%',
    left: '48%',
    width: 8,
    borderRadius: 4,
  },
  mapLabel: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  mapLabelText: {
    fontSize: FontSize.xs,
  },
  userMarker: {
    position: 'absolute',
    zIndex: 10,
  },
  userDotOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3B82F6',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  marker: {
    position: 'absolute',
    zIndex: 5,
    alignItems: 'center',
  },
  markerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  markerLabel: {
    marginTop: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  markerName: {
    fontSize: 10,
    fontWeight: FontWeight.semibold,
  },
  bottomSheet: {
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  bottomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  bottomIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  bottomInfo: {},
  bottomName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  bottomType: {
    fontSize: FontSize.sm,
  },
  bottomActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  bottomBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 6,
  },
  bottomBtnText: {
    color: '#FFF',
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
  },
});
