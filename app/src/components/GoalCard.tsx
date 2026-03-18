import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, ProgressBar, useTheme } from 'react-native-paper';

interface GoalCardProps {
  name: string;
  currentAmount: number;
  targetAmount: number;
  deadline: Date;
  icon: string;
  color: string;
  onPress?: () => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({
  name,
  currentAmount,
  targetAmount,
  deadline,
  icon,
  color,
  onPress,
}) => {
  const theme = useTheme();
  const progress = Math.min(currentAmount / targetAmount, 1);
  const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
            <Text style={[styles.icon, { color }]}>{icon === 'shield-account' ? '🛡️' : icon === 'airplane' ? '✈️' : icon === 'laptop' ? '💻' : '🎯'}</Text>
          </View>
          <View style={styles.info}>
            <Text variant="titleMedium" style={styles.name}>{name}</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
            </Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <ProgressBar 
            progress={progress} 
            color={color}
            style={styles.progressBar}
          />
          <View style={styles.amountRow}>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {formatCurrency(currentAmount)}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              of {formatCurrency(targetAmount)}
            </Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: '600',
  },
  progressSection: {
    marginTop: 4,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
});
