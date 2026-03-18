import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { Account } from '../types';

interface AccountCardProps {
  account: Account;
  onPress?: () => void;
}

export const AccountCard: React.FC<AccountCardProps> = ({ account, onPress }) => {
  const theme = useTheme();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(Math.abs(amount));
  };

  const getTypeIcon = () => {
    switch (account.type) {
      case 'checking': return '🏦';
      case 'savings': return '💰';
      case 'credit': return '💳';
      case 'investment': return '📈';
      default: return '🏦';
    }
  };

  const getTypeColor = () => {
    switch (account.type) {
      case 'checking': return '#2196F3';
      case 'savings': return '#4CAF50';
      case 'credit': return '#FF5722';
      case 'investment': return '#9C27B0';
      default: return '#666666';
    }
  };

  const isNegative = account.balance < 0;

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: getTypeColor() + '20' }]}>
            <Text style={styles.icon}>{getTypeIcon()}</Text>
          </View>
          <View style={styles.info}>
            <Text variant="titleMedium" style={styles.name}>{account.name}</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              •••• {account.mask || '0000'}
            </Text>
          </View>
        </View>
        
        <Text 
          variant="headlineSmall" 
          style={[
            styles.balance, 
            { color: isNegative ? '#FF5722' : theme.colors.onSurface }
          ]}
        >
          {isNegative ? '-' : ''}{formatCurrency(account.balance)}
        </Text>
        
        {isNegative && (
          <Text variant="bodySmall" style={{ color: '#FF5722' }}>
            Balance due
          </Text>
        )}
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
    marginBottom: 12,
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
    fontSize: 22,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: '600',
  },
  balance: {
    fontWeight: '700',
  },
});
