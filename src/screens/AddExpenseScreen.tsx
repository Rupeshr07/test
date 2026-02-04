import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../theme/colors";

export function AddExpenseScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Add Expense</Text>
      <Text style={styles.subtitle}>Capture a new transaction quickly.</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          placeholder="$0.00"
          placeholderTextColor={colors.textSecondary}
        />

        <Text style={styles.label}>Category</Text>
        <View style={styles.row}>
          {[
            "Food",
            "Transport",
            "Rent",
            "Shopping",
            "Health",
          ].map((category) => (
            <View key={category} style={styles.chip}>
              <Text style={styles.chipLabel}>{category}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Date & time</Text>
        <TextInput
          style={styles.input}
          placeholder="Mar 22, 2024 · 6:45 PM"
          placeholderTextColor={colors.textSecondary}
        />

        <Text style={styles.label}>Payment method</Text>
        <View style={styles.row}>
          {[
            "Card",
            "Cash",
            "UPI",
            "Bank",
          ].map((method) => (
            <View key={method} style={styles.chip}>
              <Text style={styles.chipLabel}>{method}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={[styles.input, styles.notes]}
          placeholder="Add a note or attach a receipt"
          placeholderTextColor={colors.textSecondary}
          multiline
        />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Recurring & Receipt</Text>
        <Text style={styles.summaryText}>
          Configure recurring expenses, attach a receipt, or enable OCR parsing for
          faster tracking.
        </Text>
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
  card: {
    marginTop: 20,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 12,
  },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.textPrimary,
    marginTop: 8,
  },
  notes: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  chip: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  chipLabel: {
    color: colors.textPrimary,
    fontSize: 12,
  },
  summaryCard: {
    marginTop: 20,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 16,
  },
  summaryTitle: {
    color: colors.textPrimary,
    fontWeight: "600",
  },
  summaryText: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 6,
  },
});
