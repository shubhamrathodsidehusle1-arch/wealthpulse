import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Transaction } from '../types';
import { format, isToday, isYesterday } from 'date-fns';

interface TransactionItemProps {
  transaction: Transaction;
}

const getCategoryIcon = (category: string): string => {
  switch (category) {
    case 'food': return '🍔';
    case 'transport': return '🚗';
    case 'shopping': return '🛍️';
    case 'entertainment': return '🎬';
    case 'bills': return '📄';
    case 'health': return '💊';
    case 'income': return '💵';
    case 'transfer': return '↔️';
    default: return '📦';
  }
};

const getCategoryColor = (category: string): string => {
  switch (category) {
    case 'food': return '#FF9800';
    case 'transport': return '#2196F3';
    case 'shopping': return '#E91E63';
    case 'entertainment': return '#9C27B0';
    case 'bills': return '#607D8B';
    case 'health': return '#4CAF50';
    case 'income': return '#4CAF50';
    case 'transfer': return '#795548';
    default: return '#9E9E9E';
  }
};

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const theme = useTheme();

  const formatDate = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'MMM d');
  };

  const formatAmount = (amount: number) => {
    const prefix = amount >= 0 ? '+' : '';
    return `${prefix}$${Math.abs(amount).toFixed(2)}`;
  };

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: getCategoryColor(transaction.category) + '20' }]}>
        <Text style={styles.icon}>{getCategoryIcon(transaction.category)}</Text>
      </View>
      
      <View style={styles.info}>
        <Text variant="titleSmall" style={styles.merchant}>{transaction.merchant}</Text>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
          {transaction.category.charAt(0).toUpperCase() + transaction.category.slice(1)} • {formatDate(transaction.date)}
        </Text>
      </View>
      
      <Text 
        variant="titleMedium" 
        style={[
          styles.amount, 
          { color: transaction.amount >= 0 ? '#4CAF50' : theme.colors.onSurface }
        ]}
      >
        {formatAmount(transaction.amount)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  info: {
    flex: 1,
  },
  merchant: {
    fontWeight: '600',
    marginBottom: 2,
  },
  amount: {
    fontWeight: '600',
  },
});
