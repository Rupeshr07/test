import React from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import { HomeScreen } from "./src/screens/HomeScreen";
import { AddExpenseScreen } from "./src/screens/AddExpenseScreen";
import { AnalyticsScreen } from "./src/screens/AnalyticsScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { colors } from "./src/theme/colors";
import { BottomNav } from "./src/components/BottomNav";

export default function App() {
  const [activeTab, setActiveTab] = React.useState("home");

  const renderScreen = () => {
    switch (activeTab) {
      case "add":
        return <AddExpenseScreen />;
      case "analytics":
        return <AnalyticsScreen />;
      case "profile":
        return <ProfileScreen />;
      case "home":
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>{renderScreen()}</View>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
});
