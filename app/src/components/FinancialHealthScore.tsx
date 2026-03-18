import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { FinancialHealth } from '../types';

interface FinancialHealthScoreProps {
  health: FinancialHealth;
}

export const FinancialHealthScore: React.FC<FinancialHealthScoreProps> = ({ health }) => {
  const theme = useTheme();

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#8BC34A';
    if (score >= 40) return '#FF9800';
    if (score >= 20) return '#FF5722';
    return '#F44336';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    if (score >= 20) return 'Needs Work';
    return 'Critical';
  };

  const breakdownItems = [
    { label: 'Savings', value: health.breakdown.savings, color: '#4CAF50' },
    { label: 'Spending', value: health.breakdown.spending, color: '#2196F3' },
    { label: 'Debts', value: health.breakdown.debts, color: '#FF9800' },
    { label: 'Goals', value: health.breakdown.goals, color: '#9C27B0' },
  ];

  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.scoreContainer}>
            <Text style={[styles.score, { color: getScoreColor(health.score) }]}>
              {health.score}
            </Text>
            <Text style={[styles.label, { color: getScoreColor(health.score) }]}>
              {getScoreLabel(health.score)}
            </Text>
          </View>
          <View style={styles.breakdown}>
            <Text variant="titleMedium" style={styles.title}>Financial Health</Text>
            <View style={styles.breakdownItems}>
              {breakdownItems.map((item) => (
                <View key={item.label} style={styles.breakdownItem}>
                  <View style={[styles.dot, { backgroundColor: item.color }]} />
                  <Text variant="bodySmall" style={styles.breakdownLabel}>{item.label}</Text>
                  <Text variant="bodySmall" style={styles.breakdownValue}>{item.value}%</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginRight: 24,
  },
  score: {
    fontSize: 48,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  breakdown: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
    marginBottom: 12,
  },
  breakdownItems: {
    gap: 8,
  },
  breakdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  breakdownLabel: {
    flex: 1,
    opacity: 0.7,
  },
  breakdownValue: {
    fontWeight: '600',
  },
});
