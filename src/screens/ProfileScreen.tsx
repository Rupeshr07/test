import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

const settings = [
  { label: "Dark mode", value: "Enabled" },
  { label: "Biometric lock", value: "Face ID" },
  { label: "Budget alerts", value: "80% & 100%" },
  { label: "Cloud sync", value: "Firebase" },
];

export function ProfileScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile & Settings</Text>
      <Text style={styles.subtitle}>Manage your account and preferences.</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>PS</Text>
        </View>
        <View>
          <Text style={styles.profileName}>Priya Sharma</Text>
          <Text style={styles.profileMeta}>Preferred currency: USD</Text>
          <Text style={styles.profileMeta}>Monthly income: $4,800</Text>
          <Text style={styles.profileMeta}>Goal: Save $12k by Dec</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Security</Text>
      <View style={styles.settingCard}>
        <Text style={styles.settingTitle}>App lock</Text>
        <Text style={styles.settingValue}>PIN + Biometrics</Text>
        <Text style={styles.settingHint}>
          Enable a secondary lock screen for sensitive data.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Preferences</Text>
      {settings.map((item) => (
        <View key={item.label} style={styles.settingRow}>
          <Text style={styles.settingLabel}>{item.label}</Text>
          <Text style={styles.settingValue}>{item.value}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Data & Backup</Text>
      <View style={styles.settingCard}>
        <Text style={styles.settingTitle}>Export data</Text>
        <Text style={styles.settingHint}>Download CSV or PDF summaries.</Text>
      </View>
      <View style={styles.settingCard}>
        <Text style={styles.settingTitle}>Restore on new device</Text>
        <Text style={styles.settingHint}>Backup available through cloud sync.</Text>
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
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  avatarText: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 18,
  },
  profileName: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  profileMeta: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 24,
    marginBottom: 12,
  },
  settingCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  settingTitle: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  settingHint: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 6,
  },
  settingRow: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingLabel: {
    color: colors.textPrimary,
    fontSize: 14,
  },
  settingValue: {
    color: colors.accentMuted,
    fontSize: 12,
  },
});
