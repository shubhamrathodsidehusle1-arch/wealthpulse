import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, FAB, useTheme, Appbar, Card, Button } from 'react-native-paper';
import { useStore } from '../store/useStore';
import { GoalCard } from '../components';

export const GoalsScreen: React.FC = () => {
  const theme = useTheme();
  const { goals } = useStore();

  // Calculate totals
  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? totalSaved / totalTarget : 0;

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
        <Appbar.Content title="Goals" titleStyle={styles.appTitle} />
        <Appbar.Action icon="cog-outline" onPress={() => {}} />
      </Appbar.Header>

      <View style={styles.content}>
        {/* Summary Card */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.summaryTitle}>
              Total Progress
            </Text>
            <View style={styles.summaryRow}>
              <Text variant="headlineMedium" style={{ fontWeight: '700' }}>
                {formatCurrency(totalSaved)}
              </Text>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
                {' '}of {formatCurrency(totalTarget)}
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${overallProgress * 100}%` }]} />
            </View>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}>
              {Math.round(overallProgress * 100)}% of total goals completed
            </Text>
          </Card.Content>
        </Card>

        {/* Goals List */}
        <Text variant="titleMedium" style={styles.sectionTitle}>
          Your Goals ({goals.length})
        </Text>

        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <GoalCard
              name={item.name}
              currentAmount={item.currentAmount}
              targetAmount={item.targetAmount}
              deadline={item.deadline}
              icon={item.icon}
              color={item.color}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
                No goals yet
              </Text>
              <Button mode="contained" style={styles.createButton} onPress={() => {}}>
                Create Your First Goal
              </Button>
            </View>
          }
        />
      </View>

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => {}}
        color="white"
      />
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
  summaryCard: {
    marginBottom: 24,
    borderRadius: 16,
  },
  summaryTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  createButton: {
    marginTop: 16,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
