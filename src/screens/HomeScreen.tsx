import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SummaryCard } from "../components/SummaryCard";
import { CategoryPill } from "../components/CategoryPill";
import { TransactionItem } from "../components/TransactionItem";
import { colors } from "../theme/colors";
import { transactions } from "../data/sampleData";

const categories = [
  { label: "Food", icon: "🍔", color: "#3DD598" },
  { label: "Transport", icon: "🚗", color: "#FFC542" },
  { label: "Rent", icon: "🏠", color: "#6C63FF" },
  { label: "Shopping", icon: "🛍️", color: "#FF6B6B" },
  { label: "Health", icon: "💊", color: "#5AC8FA" },
];

export function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Smart Expense Tracker</Text>
      <Text style={styles.subtitle}>Good evening, Priya 👋</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total balance</Text>
        <Text style={styles.balanceValue}>$12,480.90</Text>
        <Text style={styles.balanceCaption}>Monthly income: $4,800</Text>
      </View>

      <View style={styles.summaryRow}>
        <SummaryCard
          title="Monthly spend"
          value="$1,320"
          caption="-8% vs last month"
          accent={colors.warning}
        />
        <SummaryCard
          title="Remaining"
          value="$980"
          caption="Budget left"
          accent={colors.success}
        />
      </View>

      <Text style={styles.sectionTitle}>Top categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillRow}>
        {categories.map((category) => (
          <CategoryPill
            key={category.label}
            label={category.label}
            icon={category.icon}
            background={category.color}
          />
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent transactions</Text>
        <Text style={styles.link}>View all</Text>
      </View>
      <View style={styles.list}>
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </View>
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
  balanceCard: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
  },
  balanceLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  balanceValue: {
    color: colors.textPrimary,
    fontSize: 32,
    fontWeight: "700",
    marginTop: 8,
  },
  balanceCaption: {
    color: colors.textSecondary,
    marginTop: 6,
    fontSize: 12,
  },
  summaryRow: {
    flexDirection: "row",
    marginTop: 20,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 24,
  },
  pillRow: {
    marginTop: 12,
  },
  sectionHeader: {
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  link: {
    color: colors.accentMuted,
    fontSize: 12,
  },
  list: {
    marginTop: 8,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
  },
});
