import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../../lib/utils';
import { useVehicleStore } from '../../stores/vehicle-store';
import { VEHICLE_TYPES, FUEL_TYPES } from '../../constants/services';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { FontSize, FontWeight, Spacing, BorderRadius, Shadow } from '../../constants/theme';

export default function VehicleSetupScreen() {
  const router = useRouter();
  const colors = useColors();
  const addVehicle = useVehicleStore((s) => s.addVehicle);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [model, setModel] = useState('');
  const [numberPlate, setNumberPlate] = useState('');
  const [fuelType, setFuelType] = useState('Petrol');

  const selectedVehicle = VEHICLE_TYPES.find((v) => v.id === selectedType);

  const handleContinue = () => {
    if (!selectedType) {
      Alert.alert('Select Vehicle', 'Please select a vehicle type to continue.');
      return;
    }
    if (!showDetails) {
      setShowDetails(true);
      return;
    }
    if (!model.trim()) {
      Alert.alert('Vehicle Model', 'Please enter your vehicle model.');
      return;
    }

    addVehicle({
      type: selectedVehicle!.label,
      typeIcon: selectedVehicle!.icon,
      typeColor: selectedVehicle!.color,
      model,
      numberPlate: numberPlate || 'Not set',
      fuelType,
    });

    router.replace('/(tabs)');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={[styles.step, { color: colors.primary }]}>
          {showDetails ? 'STEP 2 OF 2' : 'STEP 1 OF 2'}
        </Text>
        <Text style={[styles.title, { color: colors.text }]}>
          {showDetails ? 'Vehicle Details' : 'Select Your Vehicle'}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {showDetails
            ? 'Add details about your vehicle'
            : 'What type of vehicle do you drive?'}
        </Text>
      </View>

      {!showDetails ? (
        /* Vehicle Type Grid */
        <View style={styles.grid}>
          {VEHICLE_TYPES.map((type) => {
            const isSelected = selectedType === type.id;
            return (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeCard,
                  {
                    backgroundColor: isSelected ? type.color + '18' : colors.card,
                    borderColor: isSelected ? type.color : colors.border,
                    borderWidth: isSelected ? 2 : 1,
                  },
                  isSelected && Shadow.sm,
                ]}
                onPress={() => setSelectedType(type.id)}
                activeOpacity={0.85}
              >
                <View
                  style={[
                    styles.typeIconBg,
                    { backgroundColor: type.color + (isSelected ? '25' : '12') },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={type.icon as any}
                    size={36}
                    color={type.color}
                  />
                </View>
                <Text
                  style={[
                    styles.typeLabel,
                    {
                      color: isSelected ? type.color : colors.text,
                      fontWeight: isSelected ? FontWeight.bold : FontWeight.medium,
                    },
                  ]}
                >
                  {type.label}
                </Text>
                {isSelected && (
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={20}
                    color={type.color}
                    style={styles.checkIcon}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ) : (
        /* Vehicle Details Form */
        <View style={styles.detailsForm}>
          <View style={[styles.selectedBadge, { backgroundColor: selectedVehicle!.color + '18' }]}>
            <MaterialCommunityIcons
              name={selectedVehicle!.icon as any}
              size={28}
              color={selectedVehicle!.color}
            />
            <Text style={[styles.selectedLabel, { color: selectedVehicle!.color }]}>
              {selectedVehicle!.label}
            </Text>
          </View>

          <Input
            label="Vehicle Model"
            placeholder="e.g. Toyota Corolla 2022"
            value={model}
            onChangeText={setModel}
            icon="car-info"
            autoCapitalize="words"
          />
          <Input
            label="Number Plate"
            placeholder="e.g. ABC-1234"
            value={numberPlate}
            onChangeText={setNumberPlate}
            icon="card-text-outline"
            autoCapitalize="none"
          />

          {/* Fuel Type Selector */}
          <Text style={[styles.fuelLabel, { color: colors.text }]}>Fuel Type</Text>
          <View style={styles.fuelRow}>
            {FUEL_TYPES.map((fuel) => (
              <TouchableOpacity
                key={fuel}
                style={[
                  styles.fuelChip,
                  {
                    backgroundColor: fuelType === fuel ? colors.primary : colors.surfaceElevated,
                    borderColor: fuelType === fuel ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setFuelType(fuel)}
              >
                <Text
                  style={[
                    styles.fuelChipText,
                    { color: fuelType === fuel ? '#FFF' : colors.textSecondary },
                  ]}
                >
                  {fuel}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={styles.buttonRow}>
        {showDetails && (
          <Button
            title="Back"
            variant="outline"
            onPress={() => setShowDetails(false)}
            style={{ flex: 1, marginRight: Spacing.md }}
          />
        )}
        <Button
          title={showDetails ? 'Save & Continue' : 'Continue'}
          onPress={handleContinue}
          fullWidth={!showDetails}
          size="lg"
          style={showDetails ? { flex: 2 } : undefined}
        />
      </View>

      <TouchableOpacity
        onPress={() => router.replace('/(tabs)')}
        style={styles.skipBtn}
      >
        <Text style={[styles.skipText, { color: colors.textTertiary }]}>
          Skip for now
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: 70,
    paddingBottom: Spacing.huge,
  },
  header: {
    marginBottom: Spacing.xxl,
  },
  step: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
  },
  subtitle: {
    fontSize: FontSize.md,
    marginTop: Spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.xxl,
  },
  typeCard: {
    width: '47%',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    position: 'relative',
  },
  typeIconBg: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  typeLabel: {
    fontSize: FontSize.md,
  },
  checkIcon: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
  },
  detailsForm: {
    marginBottom: Spacing.xxl,
  },
  selectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    padding: Spacing.md,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.xl,
  },
  selectedLabel: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    marginLeft: Spacing.sm,
  },
  fuelLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    marginBottom: Spacing.sm,
  },
  fuelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  fuelChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  fuelChipText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  skipBtn: {
    alignSelf: 'center',
  },
  skipText: {
    fontSize: FontSize.md,
  },
});
