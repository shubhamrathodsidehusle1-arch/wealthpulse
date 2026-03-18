import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { Text, FAB, useTheme, Appbar } from 'react-native-paper';
import { useStore } from '../store/useStore';
import { generateMockData } from '../services/mockData';
import { FinancialHealthScore, AccountCard, InsightCard, GoalCard } from '../components';

export const HomeScreen: React.FC = () => {
  const theme = useTheme();
  const { 
    accounts, 
    setAccounts, 
    insights, 
    setInsights,
    goals,
    setGoals,
    financialHealth,
    setFinancialHealth,
    isLoadingAccounts,
    setTransactions,
  } = useStore();

  const [refreshing, setRefreshing] = React.useState(false);

  const loadData = () => {
    // Load mock data
    const mockData = generateMockData();
    setAccounts(mockData.accounts);
    setTransactions(mockData.transactions);
    setInsights(mockData.insights);
    setGoals(mockData.goals);
    setFinancialHealth(mockData.financialHealth);
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    loadData();
    setTimeout(() => setRefreshing(false), 1000);
  };

  // Calculate total net worth
  const netWorth = accounts.reduce((sum, acc) => sum + acc.balance, 0);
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
        <Appbar.Content title="WealthPulse" titleStyle={styles.appTitle} />
        <Appbar.Action icon="bell-outline" onPress={() => {}} />
        <Appbar.Action icon="cog-outline" onPress={() => {}} />
      </Appbar.Header>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Net Worth Section */}
        <View style={styles.netWorthSection}>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            Total Net Worth
          </Text>
          <Text variant="displaySmall" style={styles.netWorth}>
            {formatCurrency(netWorth)}
          </Text>
          <View style={styles.changeRow}>
            <Text style={[styles.changePositive, { color: '#4CAF50' }]}>
              ↑ 2.4%
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              vs last month
            </Text>
          </View>
        </View>

        {/* Financial Health Score */}
        {financialHealth && (
          <FinancialHealthScore health={financialHealth} />
        )}

        {/* Accounts Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Accounts</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.primary }}>View All</Text>
          </View>
          {accounts.slice(0, 3).map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </View>

        {/* Insights Section */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>AI Insights</Text>
          {insights.slice(0, 3).map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </View>

        {/* Goals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Goals</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.primary }}>View All</Text>
          </View>
          {goals.slice(0, 2).map((goal) => (
            <GoalCard 
              key={goal.id} 
              goal={goal}
              name={goal.name}
              currentAmount={goal.currentAmount}
              targetAmount={goal.targetAmount}
              deadline={goal.deadline}
              icon={goal.icon}
              color={goal.color}
            />
          ))}
        </View>
      </ScrollView>

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => {}}
        color="white"
      />
    </View>
  );
};

// Fix GoalCard props
import { Goal } from '../types';
const GoalCardWrapper: React.FC<{goal: Goal}> = ({ goal }) => (
  <GoalCard
    name={goal.name}
    currentAmount={goal.currentAmount}
    targetAmount={goal.targetAmount}
    deadline={goal.deadline}
    icon={goal.icon}
    color={goal.color}
  />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appTitle: {
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  netWorthSection: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 16,
  },
  netWorth: {
    fontWeight: '700',
    marginVertical: 4,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changePositive: {
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
