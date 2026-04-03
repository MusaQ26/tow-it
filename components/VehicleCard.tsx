import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../lib/utils';
import { BorderRadius, FontSize, FontWeight, Spacing } from '../constants/theme';
import { Vehicle } from '../stores/vehicle-store';

interface VehicleCardProps {
  vehicle: Vehicle;
  selected?: boolean;
  onPress?: () => void;
  onDelete?: () => void;
  compact?: boolean;
}

export default function VehicleCard({
  vehicle,
  selected = false,
  onPress,
  onDelete,
  compact = false,
}: VehicleCardProps) {
  const colors = useColors();

  if (compact) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={[
          styles.compactCard,
          {
            backgroundColor: selected ? vehicle.typeColor + '20' : colors.surfaceElevated,
            borderColor: selected ? vehicle.typeColor : colors.border,
            borderWidth: selected ? 2 : 1,
          },
        ]}
      >
        <MaterialCommunityIcons
          name={vehicle.typeIcon as any}
          size={22}
          color={vehicle.typeColor}
        />
        <Text
          style={[styles.compactModel, { color: colors.text }]}
          numberOfLines={1}
        >
          {vehicle.model || vehicle.type}
        </Text>
        <Text style={[styles.compactPlate, { color: colors.textSecondary }]}>
          {vehicle.numberPlate}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: selected ? vehicle.typeColor : colors.border,
          borderWidth: selected ? 2 : 1,
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.iconBg,
            { backgroundColor: vehicle.typeColor + '18' },
          ]}
        >
          <MaterialCommunityIcons
            name={vehicle.typeIcon as any}
            size={28}
            color={vehicle.typeColor}
          />
        </View>
        {onDelete && (
          <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
            <MaterialCommunityIcons
              name="close-circle"
              size={22}
              color={colors.danger}
            />
          </TouchableOpacity>
        )}
      </View>
      <Text style={[styles.model, { color: colors.text }]}>
        {vehicle.model || vehicle.type}
      </Text>
      <Text style={[styles.plate, { color: colors.textSecondary }]}>
        {vehicle.numberPlate}
      </Text>
      <View style={styles.fuelBadge}>
        <MaterialCommunityIcons
          name="fuel"
          size={14}
          color={colors.textTertiary}
        />
        <Text style={[styles.fuelText, { color: colors.textTertiary }]}>
          {vehicle.fuelType}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtn: {
    padding: 2,
  },
  model: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    marginBottom: 2,
  },
  plate: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    marginBottom: Spacing.sm,
    letterSpacing: 1,
  },
  fuelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fuelText: {
    fontSize: FontSize.xs,
    marginLeft: 4,
  },
  compactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  compactModel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    marginLeft: Spacing.sm,
    marginRight: Spacing.xs,
    maxWidth: 80,
  },
  compactPlate: {
    fontSize: FontSize.xs,
  },
});
