import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { InsightCard } from "../components/InsightCard";
import { insights } from "../data/sampleData";

export function AnalyticsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Analytics</Text>
      <Text style={styles.subtitle}>Track trends and identify opportunities.</Text>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Category spending</Text>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartPlaceholderText}>Pie chart</Text>
        </View>
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Monthly comparison</Text>
        <View style={[styles.chartPlaceholder, styles.barChart]}>
          <Text style={styles.chartPlaceholderText}>Bar chart</Text>
        </View>
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Expense trends</Text>
        <View style={[styles.chartPlaceholder, styles.lineChart]}>
          <Text style={styles.chartPlaceholderText}>Line chart</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Smart insights</Text>
      {insights.map((insight) => (
        <InsightCard key={insight.id} insight={insight} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.textSecondary,
    marginTop: 4,
    fontSize: 14,
  },
  chartCard: {
    marginTop: 20,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  chartTitle: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  chartPlaceholder: {
    marginTop: 12,
    backgroundColor: colors.surfaceAlt,
    height: 160,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  chartPlaceholderText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  barChart: {
    height: 140,
  },
  lineChart: {
    height: 150,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 24,
    marginBottom: 12,
  },
});
