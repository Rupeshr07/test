import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type SummaryCardProps = {
  title: string;
  value: string;
  caption: string;
  accent?: string;
};

export function SummaryCard({ title, value, caption, accent }: SummaryCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, accent ? { color: accent } : null]}>{value}</Text>
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
    marginRight: 12,
  },
  title: {
    color: colors.textSecondary,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  value: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "700",
    marginTop: 8,
  },
  caption: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 6,
  },
});
