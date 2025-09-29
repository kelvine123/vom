import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text>© 2025 Fh260. All rights reserved.</Text>
      <Text>Sign In | Back Page | Admin</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
});
