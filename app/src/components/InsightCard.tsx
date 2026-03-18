import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, useTheme } from 'react-native-paper';
import { Insight } from '../types';

interface InsightCardProps {
  insight: Insight;
  onAction?: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight, onAction }) => {
  const theme = useTheme();

  const getTypeStyles = () => {
    switch (insight.type) {
      case 'warning':
        return { bg: '#FF572220', border: '#FF5722', icon: '⚠️' };
      case 'tip':
        return { bg: '#2196F320', border: '#2196F3', icon: '💡' };
      case 'achievement':
        return { bg: '#4CAF5020', border: '#4CAF50', icon: '🎉' };
      case 'prediction':
        return { bg: '#9C27B020', border: '#9C27B0', icon: '📊' };
      default:
        return { bg: '#66666620', border: '#666666', icon: 'ℹ️' };
    }
  };

  const typeStyles = getTypeStyles();

  return (
    <Card style={[styles.card, { borderLeftColor: typeStyles.border, borderLeftWidth: 4 }]}>
      <Card.Content>
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: typeStyles.bg }]}>
            <Text style={styles.icon}>{typeStyles.icon}</Text>
          </View>
          <View style={styles.info}>
            <Text variant="titleSmall" style={styles.title}>{insight.title}</Text>
          </View>
        </View>
        
        <Text variant="bodyMedium" style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
          {insight.description}
        </Text>

        {insight.actionable && insight.actionLabel && (
          <Button 
            mode="text" 
            compact 
            onPress={onAction}
            style={styles.actionButton}
            labelStyle={styles.actionLabel}
          >
            {insight.actionLabel} →
          </Button>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  icon: {
    fontSize: 18,
  },
  info: {
    flex: 1,
  },
  title: {
    fontWeight: '600',
  },
  description: {
    lineHeight: 20,
  },
  actionButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  actionLabel: {
    color: '#2196F3',
  },
});
