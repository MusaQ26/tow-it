import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface RatingStarsProps {
  rating: number;
  size?: number;
  color?: string;
}

export default function RatingStars({ rating, size = 18, color = '#F59E0B' }: RatingStarsProps) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <MaterialCommunityIcons key={i} name="star" size={size} color={color} />
      );
    } else if (i - 0.5 <= rating) {
      stars.push(
        <MaterialCommunityIcons key={i} name="star-half-full" size={size} color={color} />
      );
    } else {
      stars.push(
        <MaterialCommunityIcons key={i} name="star-outline" size={size} color={color} />
      );
    }
  }

  return <View style={styles.row}>{stars}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
