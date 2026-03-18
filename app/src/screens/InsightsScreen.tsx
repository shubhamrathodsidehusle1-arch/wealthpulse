import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, useTheme, Appbar, SegmentedButtons } from 'react-native-paper';
import { useState } from 'react';
import { useStore } from '../store/useStore';
import { InsightCard } from '../components';

export const InsightsScreen: React.FC = () => {
  const theme = useTheme();
  const { insights } = useStore();
  const [filter, setFilter] = useState('all');

  const filteredInsights = insights.filter((insight) => {
    if (filter === 'all') return true;
    return insight.type === filter;
  });

  const getFilterCounts = () => ({
    all: insights.length,
    warning: insights.filter(i => i.type === 'warning').length,
    tip: insights.filter(i => i.type === 'tip').length,
    achievement: insights.filter(i => i.type === 'achievement').length,
    prediction: insights.filter(i => i.type === 'prediction').length,
  });

  const counts = getFilterCounts();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header style={{ backgroundColor: theme.colors.surface }}>
        <Appbar.Content title="AI Insights" titleStyle={styles.appTitle} />
        <Appbar.Action icon="refresh" onPress={() => {}} />
      </Appbar.Header>

      <View style={styles.content}>
        {/* Filter Tabs */}
        <SegmentedButtons
          value={filter}
          onValueChange={setFilter}
          buttons={[
            { value: 'all', label: `All (${counts.all})` },
            { value: 'tip', label: `💡 Tips (${counts.tip})` },
            { value: 'warning', label: `⚠️ Warnings (${counts.warning})` },
          ]}
          style={styles.segmentedButtons}
        />

        {/* Insights List */}
        <FlatList
          data={filteredInsights}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <InsightCard insight={item} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
                No insights yet
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center', marginTop: 8 }}>
                Connect your accounts to receive AI-powered financial insights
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
  segmentedButtons: {
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
});
