// screens/WelcomeHome.tsx
import ContactForm from "@/components/ContactForm";
import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, ScrollView } from "react-native";
import SignInScreen from "../SignIn";

// ✅ Utility to detect region without expo-localization
function getDeviceRegion() {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    const parts = locale.split("-");
    return parts.length > 1 ? parts[1].toUpperCase() : "Unknown";
  } catch (e) {
    return "Unknown";
  }
}

export default function WelcomeHome() {
   const [showSignIn, setShowSignIn] = useState(false); // 👈 state to toggle screen
  const [country, setCountry] = useState("Unknown");
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigation = useNavigation();

  const states = [
    { name: "Texas", timeZone: "America/Chicago" },
    { name: "Kisumu", timeZone: "Africa/Nairobi" },
    { name: "Utah", timeZone: "America/Denver" },
    { name: "Idaho", timeZone: "America/Denver" },
    { name: "Mbale", timeZone: "Africa/Kampala" },
    { name: "Accra", timeZone: "Africa/Accra" },
  ];

  useEffect(() => {
    setCountry(getDeviceRegion());
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % states.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const renderCarouselItem = ({ item, index }: any) => {
    if (index !== currentIndex) return null;
    const now = new Date();
    const time = new Intl.DateTimeFormat("en-US", {
      timeZone: item.timeZone,
      timeStyle: "medium",
      dateStyle: "short",
    }).format(now);

    return (
      <View style={styles.carouselItem}>
        <Text style={styles.carouselTitle}>{item.name}</Text>
        <Text style={styles.carouselText}>State Time: {time}</Text>
      </View>
    );
  };

  return (
  
    <View style={styles.container}>
      {/* Header */}
      
      
      <View style={styles.topBar}>
        <View style={styles.leftSection}>
          {/* Hamburger Menu to open Drawer */}
          <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
            <Ionicons name="menu" size={26} color="#fff" />
          </TouchableOpacity>

          {/* Logo */}
          <Image
            source={require("../../assets/images/fhlogo.jpg")}
            style={styles.logo}
          />
        </View>
        <View style={styles.header}>
        <Text style={styles.headerText}>fh260</Text>
      </View>
      </View>

      {/* Hero */}
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Welcome to fh260</Text>
        <Text style={styles.heroSubtitle}>We start counting from here</Text>
        <TouchableOpacity style={styles.cta} onPress={() => setShowSignIn(!showSignIn)}>
  <Text style={styles.ctaText}>Sign In Now</Text>
</TouchableOpacity>
      </View>
      
      {/* 👇 Show Sign In form only if button is pressed */}
        {showSignIn && <SignInScreen />}

      {/* Mandate */}
      <View style={styles.mandate}>
        <Text style={styles.sectionTitle}>Streamline Impact, Amplify Efficiency</Text>
        <Text style={styles.sectionText}>
          At Family Humanitarian, we empower our teams with tools designed to simplify operations,
          reduce administrative burdens, and focus energy where it matters most.
        </Text>
        <Text style={styles.sectionTitle}>Foundation of Excellence</Text>
        <Text style={styles.sectionText}>
          Family Humanitarian has earned a 4-star rating from Charity Navigator and a Platinum Seal
          of Transparency from GuideStar.
        </Text>
      </View>

      {/* Timezone */}
      <View style={styles.timezone}>
        <Text style={styles.sectionTitle}>Time Zone</Text>
        <Text style={styles.sectionText}>Your Country: {country}</Text>

        <FlatList
          data={states}
          renderItem={renderCarouselItem}
          keyExtractor={(item) => item.name}
          extraData={currentIndex}
          scrollEnabled={false}   // ✅ disables nested scrolling
        />
      </View>

         <View style={styles.card}>
            <Text style={styles.cardTitle}>Contact Us</Text>
            <ContactForm />
          </View>
         
          {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 Fh260. All rights reserved.</Text>
      </View>

</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f5fa" },
  header: {
    backgroundColor: "#003366",
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
 topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0A0F2C",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

   scroll: { 
    padding: 15, 
    alignItems: "center" 
  },

  card: {
    backgroundColor: "#f1f4faff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: "90%",
    elevation: 3,
  },

   cardTitle: { fontSize: 17, fontWeight: "bold", marginBottom: 6 },
  text: { fontSize: 14, color: "#333", marginBottom: 6 },
  button: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
    alignItems: "center",
  },

   leftSection: { flexDirection: "row", alignItems: "center" },
  logo: { width: 70, height: 30, resizeMode: "contain", marginLeft: 10 },

  headerText: { color: "white", fontSize: 20, fontWeight: "bold" },
  hero: { padding: 40, alignItems: "center", backgroundColor: "#004080" },
  heroTitle: { fontSize: 28, color: "white", fontWeight: "bold" },
  heroSubtitle: { fontSize: 16, color: "white", marginVertical: 10 },
  cta: { backgroundColor: "#ffcc00", padding: 10, borderRadius: 5, marginTop: 10 },
  ctaText: { fontSize: 16, fontWeight: "bold" },
  mandate: { padding: 20, backgroundColor: "#003366" },
  sectionTitle: { fontSize: 22, color: "white", fontWeight: "bold", marginBottom: 10 },
  sectionText: { fontSize: 14, color: "white", marginBottom: 15, lineHeight: 20 },
  timezone: { padding: 20, backgroundColor: "#389eacff", flex: 1 },
  carouselItem: { backgroundColor: "#004080", padding: 20, borderRadius: 10 },
  carouselTitle: { fontSize: 18, color: "white", fontWeight: "bold" },
  carouselText: { fontSize: 14, color: "white" },
  footer: { backgroundColor: "#003366", padding: 15, alignItems: "center" },
  footerText: { color: "white", fontSize: 12 },
  footerLinks: { color: "#ffcc00", marginTop: 5, fontWeight: "bold" },
});
