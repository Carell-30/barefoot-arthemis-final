import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '@/constants/designSystem';

interface CategoryCardProps {
  name: string;
  emoji: string;
  color: string;
  gradientColors?: string[];
  onPress: () => void;
}

export default function CategoryCard({ name, emoji, color, gradientColors, onPress }: CategoryCardProps) {
  const gradient = gradientColors || [color, color];
  
  return (
    <TouchableOpacity style={styles.cardWrapper} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.card, { backgroundColor: color }, Shadows.md]}>
        <View style={styles.cardContent}>
          <Text style={styles.categoryName}>{name}</Text>
          <View style={styles.emojiContainer}>
            <Text style={styles.emoji}>{emoji}</Text>
          </View>
        </View>
        <View style={styles.decorativeCircle1} />
        <View style={styles.decorativeCircle2} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    width: '48%',
    aspectRatio: 1,
    marginBottom: Spacing.base,
  },
  card: {
    flex: 1,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  cardContent: {
    zIndex: 2,
  },
  categoryName: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.surface,
    marginBottom: Spacing.sm,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  emojiContainer: {
    alignSelf: 'flex-end',
    marginTop: 'auto',
  },
  emoji: {
    fontSize: 64,
  },
  decorativeCircle1: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 100,
    height: 100,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.15)',
    zIndex: 1,
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 70,
    height: 70,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.1)',
    zIndex: 1,
  },
});
