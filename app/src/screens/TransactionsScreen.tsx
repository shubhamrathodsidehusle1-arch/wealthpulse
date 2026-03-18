import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Searchbar, Chip, useTheme, Appbar } from 'react-native-paper';
import { useStore } from '../store/useStore';
import { TransactionItem } from '../components';
import { Transaction, TransactionCategory } from '../types';

const categories: (TransactionCategory | 'all')[] = [
  'all', 'food', 'transport', 'shopping', 'entertainment', 'bills', 'health', 'income'
];

export const TransactionsScreen: React.FC = () => {
  const theme = useTheme();
  const { transactions } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TransactionCategory | 'all'>('all');

  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const matchesSearch = txn.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || txn.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [transactions, searchQuery, selectedCategory]);

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header style={{ backgroundColor: theme.colors.surface }}>
        <Appbar.Content title="Transactions" titleStyle={styles.appTitle} />
        <Appbar.Action icon="filter-variant" onPress={() => {}} />
      </Appbar.Header>

      <View style={styles.content}>
        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { backgroundColor: '#4CAF5020' }]}>
            <Text variant="bodySmall" style={{ color: '#4CAF50' }}>Income</Text>
            <Text variant="titleLarge" style={{ color: '#4CAF50', fontWeight: '700' }}>
              {formatCurrency(totalIncome)}
            </Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: '#FF572220' }]}>
            <Text variant="bodySmall" style={{ color: '#FF5722' }}>Expenses</Text>
            <Text variant="titleLarge" style={{ color: '#FF5722', fontWeight: '700' }}>
              {formatCurrency(totalExpenses)}
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <Searchbar
          placeholder="Search transactions..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />

        {/* Category Chips */}
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
          renderItem={({ item }) => (
            <Chip
              mode={selectedCategory === item ? 'flat' : 'outlined'}
              selected={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.chip,
                selectedCategory === item && { backgroundColor: theme.colors.primary }
              ]}
              textStyle={selectedCategory === item ? { color: 'white' } : undefined}
            >
              {item === 'all' ? 'All' : item.charAt(0).toUpperCase() + item.slice(1)}
            </Chip>
          )}
        />

        {/* Transactions List */}
        <FlatList
          data={filteredTransactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TransactionItem transaction={item} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
                No transactions found
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appTitle: {
    fontWeight: '700',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  searchBar: {
    marginBottom: 12,
    borderRadius: 12,
  },
  chipsContainer: {
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    marginRight: 8,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
});
