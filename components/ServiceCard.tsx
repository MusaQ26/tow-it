import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, useWindowDimensions } from 'react-native';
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
  const { width } = useWindowDimensions();
  // 2 columns with padding accounted for
  const cardWidth = (width - Spacing.lg * 2 - Spacing.md) / 2;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.card,
        {
          width: cardWidth,
          maxWidth: 220,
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
          size={30}
          color={service.color}
        />
      </View>
      <Text
        style={[styles.title, { color: colors.text }]}
        numberOfLines={2}
      >
        {service.title}
      </Text>
      <Text
        style={[styles.subtitle, { color: colors.textSecondary }]}
        numberOfLines={2}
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
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    minHeight: 140,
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
    marginBottom: 3,
  },
  subtitle: {
    fontSize: FontSize.sm,
    lineHeight: 18,
  },
  emergencyBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  emergencyText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: FontWeight.bold,
    letterSpacing: 1,
  },
});
