// screens/AboutScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from "react-native";

export default function AboutScreen() {
    const navigation = useNavigation();
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      {/* Hero section */}
        <View style={styles.hero}>
  <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
    <Ionicons name="menu" size={26} color="#fff" />
  </TouchableOpacity>
  <Text style={[styles.heroTitle, { marginLeft: 10 }]}>
    About Us
  </Text>
</View>

      <View style={styles.aboutHeader}>
        <Text style={styles.title}>About Family Humanitarian Organisation</Text>
        <Text style={styles.subtitle}>
          Bringing clean water and sanitation to underserved communities across
          Africa, one well at a time.
        </Text>
      </View>

      {/* Mission Section */}
      <View style={styles.missionSection}>
        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.sectionText}>
          The Family Humanitarian Organisation (FH260) is dedicated to
          addressing one of the most fundamental human rights: access to clean
          water. Our mission is to transform lives in underserved communities
          across Africa by providing sustainable water solutions through well
          drilling projects and sanitation initiatives.
        </Text>
        <Text style={styles.sectionText}>
          Since our founding, we have focused on creating lasting change in
          Kenya, Uganda, Ghana and with advancement into Zambia and Tanzania
          soon, empowering communities to break the cycle of water scarcity and
          build healthier futures.
        </Text>
        <Text style={styles.sectionText}>
          Through partnerships with local leaders and communities, we ensure
          that each project is sustainable, culturally appropriate, and managed
          by those it serves.
        </Text>
      </View>

      {/* Stats Section */}
      <View style={styles.statsSection}>
        <Text style={styles.statsTitle}>Our Impact</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Wells Drilled</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1.2M+</Text>
            <Text style={styles.statLabel}>People Served</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Countries</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Reduction in Illness</Text>
          </View>
        </View>
      </View>

      {/* Leaders Section */}
      <View style={styles.leadersSection}>
        <Text style={styles.sectionTitle}>Our Country Leaders</Text>
        <View style={styles.leaderCard}>
          {/* <Image
            source={require("../assets/images/kenyaDr.jpg")}
            style={styles.leaderImage}
          /> */}
          <View style={styles.leaderInfo}>
            <Text style={styles.leaderName}>Kelvine Inganga</Text>
            <Text style={styles.leaderRole}>Kenya Country Director</Text>
            <Text style={styles.leaderQuote}>
              "Water is not just a resource; it's the lifeblood of communities."
            </Text>
          </View>
        </View>

        <View style={styles.leaderCard}>
          {/* <Image
            source={require("../assets/images/ugandaDr.jpg")}
            style={styles.leaderImage}
          /> */}
          <View style={styles.leaderInfo}>
            <Text style={styles.leaderName}>Michael Mbithi</Text>
            <Text style={styles.leaderRole}>Uganda Country Director</Text>
            <Text style={styles.leaderQuote}>
              "Every well we drill represents hope for mothers, children, and
              entire communities."
            </Text>
          </View>
        </View>

        {/* ➕ Add other leaders the same way */}
      </View>

      {/* Contact Section */}
      <View style={styles.contactSection}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.contactText}>📧 info@fh260.org</Text>
        <Text style={styles.contactText}>📞 +1 (123) 456-7890</Text>
        <Text style={styles.contactText}>
          🏢 Family Humanitarian Africa Headquarters
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 FH260. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  aboutHeader: { alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#0066cc" },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },
//   Hero section
hero: {
  backgroundColor: "#0c2340",
  padding: 20,
  flexDirection: "row",   // arrange children in a row
  alignItems: "center",   // vertically center items
},
//   Hero title
 heroTitle: { color: "white", fontSize: 24, fontWeight: "bold" },
  section: { padding: 20 },
  toolCard: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
    borderLeftWidth: 6,
    borderLeftColor: "#3e64ff",
  },

  missionSection: {
    backgroundColor: "powderblue",
    margin: 15,
    padding: 20,
    borderRadius: 10,
  },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#0066cc", marginBottom: 10 },
  sectionText: { fontSize: 14, color: "#333", marginBottom: 10, lineHeight: 20 },

  statsSection: {
    backgroundColor: "#0066cc",
    padding: 20,
    borderRadius: 10,
    margin: 15,
  },
  statsTitle: { color: "white", fontSize: 20, fontWeight: "bold", textAlign: "center" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around", marginTop: 20 },
  statItem: { alignItems: "center", margin: 10 },
  statNumber: { fontSize: 24, color: "white", fontWeight: "bold" },
  statLabel: { fontSize: 14, color: "white" },

  leadersSection: { margin: 15 },
  leaderCard: {
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 3,
  },
  leaderImage: { width: "100%", height: 200 },
  leaderInfo: { padding: 15 },
  leaderName: { fontSize: 16, fontWeight: "bold", color: "#0066cc" },
  leaderRole: { fontSize: 14, color: "#666", marginBottom: 8 },
  leaderQuote: {
    fontStyle: "italic",
    color: "#555",
    borderLeftWidth: 3,
    borderLeftColor: "#0066cc",
    paddingLeft: 10,
  },

  contactSection: { padding: 20, alignItems: "center" },
  contactText: { fontSize: 14, marginBottom: 5, color: "#333" },

  footer: { backgroundColor: "#003366", padding: 15, alignItems: "center" },
  footerText: { color: "white", fontSize: 12 },
});
