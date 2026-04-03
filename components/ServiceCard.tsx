import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../lib/utils';
import { BorderRadius, FontSize, FontWeight, Shadow, Spacing } from '../constants/theme';
import { ServiceDefinition } from '../constants/services';

interface ServiceCardProps {
  service: ServiceDefinition;
  onPress: () => void;
  index: number;
}

export default function ServiceCard({ service, onPress, index }: ServiceCardProps) {
  const colors = useColors();
  const isEmergency = service.category === 'emergency';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: isEmergency ? service.color + '40' : colors.border,
          borderWidth: isEmergency ? 1.5 : 1,
        },
        Shadow.sm,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: service.color + '18' },
        ]}
      >
        <MaterialCommunityIcons
          name={service.icon as any}
          size={28}
          color={service.color}
        />
      </View>
      <Text
        style={[styles.title, { color: colors.text }]}
        numberOfLines={1}
      >
        {service.title}
      </Text>
      <Text
        style={[styles.subtitle, { color: colors.textSecondary }]}
        numberOfLines={1}
      >
        {service.subtitle}
      </Text>
      {isEmergency && (
        <View style={[styles.emergencyBadge, { backgroundColor: service.color }]}>
          <Text style={styles.emergencyText}>SOS</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.xs,
    marginBottom: Spacing.md,
    minHeight: 130,
    position: 'relative',
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: FontSize.xs,
  },
  emergencyBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  emergencyText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: FontWeight.bold,
  },
});
